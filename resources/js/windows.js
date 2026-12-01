import { command, commands, keys, shell } from './terminal';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/** The addresses that open as a window on the desk: a thought and the list of them. */
const PAGE = /^\/(thought\/[^/]+|thoughts)$/;

/**
 * The page windows open now, oldest first: each one's address, the element it grew out of and
 * shrinks back into, and whether opening it pushed a history entry (closing it then goes back).
 */
const pages = [];

let deskTitle = document.title;
let readme = null;
let tab = null;

/**
 * Every window on the desk is a <dialog class="window">. A [data-window] folder opens its window,
 * growing out of the folder. A link to a thought or to /thoughts opens that page as a window over
 * the desk, grown out of the link, and puts its address in the bar; closing it shrinks it back and
 * goes back. "More about me" grows the README in place into /about. Loaded at one of those
 * addresses, the server renders the window open, and it's picked up here as if it had been opened.
 */
export function windows() {
    deskTitle = document.querySelector('[data-desk-title]')?.dataset.deskTitle ?? document.title;
    readme = document.getElementById('window-about');
    tab = document.querySelector('[data-window="about"]');

    document.querySelectorAll('dialog.window').forEach(wire);
    keys();

    for (const folder of document.querySelectorAll('[data-window]')) {
        folder.addEventListener('click', () => show(document.getElementById(`window-${folder.dataset.window}`), folder));
    }

    // The short README is a glance: any click or scroll puts it away. Grown into About, it stays.
    const away = () => readme.hasAttribute('data-grown') || hide(readme, tab);
    addEventListener('wheel', away, { passive: true });
    addEventListener('touchmove', away, { passive: true });
    readme.addEventListener('click', (event) => event.target.closest('a') || away());

    readme.querySelector('[data-grow]').addEventListener('click', (event) => {
        if (plain(event)) {
            event.preventDefault();
            grow();
        }
    });

    document.addEventListener('click', (event) => {
        const link = event.target.closest('a[href]');

        if (event.defaultPrevented || !link || !plain(event) || link.target || link.origin !== location.origin || !PAGE.test(link.pathname)) {
            return;
        }

        event.preventDefault();

        const pane = link.closest('[data-notes-list]')?.closest('dialog').querySelector('[data-notes-pane]');

        if (pane?.checkVisibility()) {
            note(pane, link);
        } else {
            open(link.pathname, link);
        }
    });

    addEventListener('popstate', () => {
        const index = pages.findLastIndex((page) => page.path === location.pathname);

        pages.slice(index + 1).reverse().forEach(shrink);

        if (index === -1 && location.pathname === '/about') {
            grow(false);
        } else if (index === -1 && PAGE.test(location.pathname)) {
            open(location.pathname, originOf(location.pathname), false);
        }
    });

    const arrived = document.querySelector('dialog[data-page-window][open]');

    if (arrived) {
        // Already open as the page itself: made modal again without playing the opening.
        arrived.setAttribute('data-instant', '');
        arrived.close();
        arrived.showModal();
        commands(arrived);
        requestAnimationFrame(() => requestAnimationFrame(() => arrived.removeAttribute('data-instant')));

        pages.push({ dialog: arrived, path: location.pathname, origin: originOf(location.pathname), title: document.title, pushed: false });
    } else if (tab.hasAttribute('data-open-on-load') && ['', '#intro'].includes(location.hash)) {
        setTimeout(() => readme.open || show(readme, tab), reduced.matches ? 0 : 900);
    }
}

/** A left click without a modifier, which would otherwise open a new tab or window. */
function plain(event) {
    return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function wire(dialog) {
    shell(dialog.querySelector('[data-shell]'), () => dialog.querySelector('[data-close]').click());

    dialog.querySelector('[data-close]').addEventListener('click', (event) => {
        event.preventDefault();
        dismiss(dialog);
    });

    dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        dismiss(dialog);
    });

    dialog.addEventListener('click', (event) => event.target === dialog && dismiss(dialog));
}

/** What a window loaded at this address shrinks back into: the link on the desk that opens it, if there is one. */
function originOf(path) {
    if (path === '/about') {
        return tab;
    }

    return [...document.querySelectorAll('[data-scroller] a[href]')].find((link) => link.pathname === path) ?? null;
}

/** Scales the window from the middle of the element it grows out of, or from its own middle when that's off screen. */
function aim(dialog, origin) {
    const from = origin?.isConnected && origin.getBoundingClientRect();

    dialog.style.transformOrigin = '';

    if (!from || from.bottom < 0 || from.right < 0 || from.top > innerHeight || from.left > innerWidth) {
        return;
    }

    // Measured mid-scale, so from its centre, which a centred scale leaves in place, and its unscaled size.
    const box = dialog.getBoundingClientRect();
    const left = box.left + box.width / 2 - dialog.offsetWidth / 2;
    const top = box.top + box.height / 2 - dialog.offsetHeight / 2;
    dialog.style.transformOrigin = `${from.left + from.width / 2 - left}px ${from.top + from.height / 2 - top}px`;
}

function show(dialog, origin) {
    dialog.removeAttribute('data-closing');
    dialog.showModal();
    aim(dialog, origin);
    commands(dialog);
}

function hide(dialog, origin, done) {
    if (dialog.hasAttribute('data-closing')) {
        return;
    }

    // Chrome closes a modal on Escape itself when there's been no click since it opened, even if the cancel is prevented.
    if (!dialog.open) {
        return done?.();
    }

    aim(dialog, origin);
    dialog.setAttribute('data-closing', '');

    setTimeout(() => {
        dialog.close();
        done?.();

        if (origin?.isConnected && !reduced.matches) {
            origin.animate({ scale: ['1', '1.12', '0.98', '1'] }, { duration: 380, easing: 'ease-out' });
        }
    }, parseFloat(getComputedStyle(dialog).transitionDuration) * 1000);
}

/** The close dot, Escape or a click beside the window: a page window goes back to where it was opened from. */
function dismiss(dialog) {
    const page = pages.findLast((open) => open.dialog === dialog);

    if (!page) {
        hide(dialog, dialog === readme ? tab : document.querySelector(`[data-window="${dialog.id.replace('window-', '')}"]`));
    } else if (page === pages.at(-1) && page.pushed) {
        history.back();
    } else if (page === pages.at(-1)) {
        shrink(page);
        history.replaceState(null, '', pages.at(-1)?.path ?? '/');
    }
}

function shrink(page) {
    pages.splice(pages.indexOf(page), 1);
    document.title = pages.at(-1)?.title ?? deskTitle;

    hide(page.dialog, page.origin, () => (page.dialog === readme ? readme.removeAttribute('data-grown') : page.dialog.remove()));
}

async function fetchPage(path) {
    const response = await fetch(path, { headers: { Accept: 'text/html' } });

    if (!response.ok) {
        throw new Error(`${path} answered ${response.status}`);
    }

    return new DOMParser().parseFromString(await response.text(), 'text/html');
}

let opening = false;

async function open(path, origin, push = true) {
    if (opening || pages.some((page) => page.path === path)) {
        return;
    }

    opening = true;

    try {
        const page = await fetchPage(path);
        const dialog = page.querySelector('dialog[data-page-window]');

        dialog.removeAttribute('open');
        document.body.append(dialog);
        wire(dialog);

        pages.push({ dialog, path, origin, title: page.title, pushed: true });

        if (push) {
            history.pushState(null, '', path);
        }

        document.title = page.title;
        show(dialog, origin);
    } catch {
        location.assign(path);
    } finally {
        opening = false;
    }
}

/** The README grows in place into the About page, opening first when it isn't. */
function grow(push = true) {
    const title = readme.dataset.pageTitle;

    if (!readme.open) {
        readme.setAttribute('data-grown', '');
        show(readme, tab);
    } else if (document.startViewTransition && !reduced.matches) {
        document.startViewTransition(() => readme.setAttribute('data-grown', '')).updateCallbackDone.then(() => commands(readme));
    } else {
        readme.setAttribute('data-grown', '');
        commands(readme);
    }

    pages.push({ dialog: readme, path: '/about', origin: tab, title, pushed: true });

    if (push) {
        history.pushState(null, '', '/about');
    }

    document.title = title;
}

/** In the thoughts window, a thought opens in the pane beside the list, like a note. */
async function note(pane, link) {
    let page;

    try {
        page = await fetchPage(link.pathname);
    } catch {
        location.assign(link.href);

        return;
    }

    const article = page.querySelector('[data-article]');
    article.querySelector('[autofocus]')?.removeAttribute('autofocus');
    pane.querySelector('[data-article]').replaceWith(article);
    pane.querySelector('[data-command]').textContent = `cat thoughts/${link.pathname.split('/').pop()}.md`;
    pane.scrollTop = 0;
    command(pane);

    for (const item of link.closest('[data-notes-list]').querySelectorAll('a')) {
        item === link ? item.setAttribute('aria-current', 'true') : item.removeAttribute('aria-current');
    }
}
