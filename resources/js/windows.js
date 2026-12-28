import { command, commands, keys, shell } from './terminal';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/** The addresses that open as a window on the desk: a thought, the list of them, the Year Wrapped skill, and the privacy and support of Low Moon and Loose Limbs. */
const PAGE = /^\/(thought\/[^/]+|thoughts|skills\/year-wrapped|low-moon|loose-limbs)$/;

/**
 * The page windows open now, oldest first: each one's address, the element it grew out of and
 * shrinks back into, and whether opening it pushed a history entry (closing it then goes back).
 */
const pages = [];

/** Windows minimised into the Dock: each one's spot there and, for a page window, its page and where it grew from. */
const minimised = new Map();

const ZOOM_STEP = 0.15;
const ZOOM_MOST = 1.6;

let deskTitle = document.title;
let readme = null;
let tab = null;
let dock = null;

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
    dock = document.querySelector('[data-dock]');

    document.querySelectorAll('dialog.window').forEach(wire);
    keys();

    // A reading pane's progress, shown as the line under its window's title bar. Scroll doesn't bubble, so it's caught on the way down, which covers windows fetched later too.
    document.addEventListener('scroll', ({ target }) => {
        if (target instanceof Element && target.hasAttribute('data-progress')) {
            const room = target.scrollHeight - target.clientHeight;
            target.closest('dialog').querySelector('[data-progress-bar]').style.setProperty('--progress', room > 0 ? target.scrollTop / room : 0);
        }
    }, { capture: true, passive: true });

    for (const folder of document.querySelectorAll('[data-window]')) {
        folder.addEventListener('click', () => show(document.getElementById(`window-${folder.dataset.window}`), folder));
    }

    // The short README is a glance: any click or scroll puts it away. Grown into About, it stays.
    const away = () => readme.hasAttribute('data-grown') || hide(readme, tab);
    addEventListener('wheel', away, { passive: true });
    addEventListener('touchmove', away, { passive: true });
    let reach;
    readme.addEventListener('click', (event) => {
        if (event.target.closest('a, button') || readme.hasAttribute('data-grown')) {
            return;
        }

        // A click beside it still lands on what it was aimed at, such as Subscribe or a Dock icon, once the glance is out of the way.
        const { left, right, top, bottom } = readme.getBoundingClientRect();
        const outside = event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
        // Found once it's closed: until then the glance is modal and the page under it can't be hit.
        readme.removeEventListener('close', reach);
        reach = () => outside && document.elementFromPoint(event.clientX, event.clientY)?.closest('a, button')?.click();
        readme.addEventListener('close', reach, { once: true });
        away();
    });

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

    dialog.querySelector('[data-minimise]').addEventListener('click', () => minimise(dialog));
    dialog.querySelector('[data-zoom]').addEventListener('click', () => zoom(dialog));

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

/** Opens a window out of an element; a minimised one leaves the Dock, and a page window takes its address back. */
function show(dialog, origin, push = true) {
    const parked = minimised.get(dialog);

    minimised.delete(dialog);
    dialog.removeAttribute('data-closing');
    dialog.removeAttribute('data-minimising');
    dialog.toggleAttribute('data-from-dock', Boolean(parked) && origin === parked.item);
    dialog.showModal();
    aim(dialog, origin);
    commands(dialog);
    parked?.item.remove();

    if (parked?.page) {
        Object.assign(parked.page, { origin: parked.origin, pushed: true });
        pages.push(parked.page);
        document.title = parked.page.title;

        if (push) {
            history.pushState(null, '', parked.page.path);
        }
    }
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

    hide(page.dialog, page.origin, () => minimised.has(page.dialog) || (page.dialog === readme ? readme.removeAttribute('data-grown') : page.dialog.remove()));
}

/**
 * The yellow light minimises a window into the Dock, where it waits as a small window of its own
 * until it, or the folder or link that opens it, is clicked. A page window gives up its address
 * meanwhile. Without the Dock in sight, as on a phone, it closes instead.
 */
function minimise(dialog) {
    const page = pages.findLast((open) => open.dialog === dialog);

    if (!dock?.checkVisibility() || (page && page !== pages.at(-1))) {
        return dismiss(dialog);
    }

    const item = park(dialog);
    minimised.set(dialog, { item, page, origin: page?.origin });
    dialog.setAttribute('data-minimising', '');

    if (page) {
        page.origin = item;
        dismiss(dialog);
    } else {
        hide(dialog, item);
    }
}

/** A minimised window's spot in the Dock: a small window with its title on it, labelled with its path. */
function park(dialog) {
    const item = document.createElement('button');
    const path = dialog.querySelector('.lights + span').textContent.trim();

    item.type = 'button';
    item.className = 'dock-item dock-minimised';
    item.setAttribute('aria-label', `Restore ${path}`);
    item.innerHTML = '<span class="dock-label" aria-hidden="true"></span><span class="dock-icon" aria-hidden="true"><span></span></span>';
    item.querySelector('.dock-label').textContent = path;
    item.querySelector('.dock-icon span').textContent = document.getElementById(dialog.getAttribute('aria-labelledby'))?.firstChild?.textContent.trim() ?? '';
    item.addEventListener('click', () => show(dialog, item));
    dock.append(item);

    return item;
}

/**
 * The green light makes a window a step bigger, text and all, up to as big as it goes; the click
 * after that puts it back. Hollsy has something to say about it either way.
 */
function zoom(dialog) {
    const level = Number(dialog.style.getPropertyValue('--zoom')) || 1;
    const grown = Math.round((level + ZOOM_STEP) * 100) / 100;
    const next = grown > ZOOM_MOST ? 1 : grown;

    dialog.style.setProperty('--zoom', String(next));

    if (!reduced.matches) {
        dialog.style.transformOrigin = '';
        dialog.animate({ scale: [level / next, 1] }, { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }

    dispatchEvent(new CustomEvent('zoom', { detail: { reset: next === 1 } }));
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

    const parked = [...minimised.keys()].find((dialog) => minimised.get(dialog).page?.path === path);

    if (parked) {
        return show(parked, origin, push);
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

    if (minimised.get(readme)?.page) {
        return show(readme, tab, push);
    }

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
