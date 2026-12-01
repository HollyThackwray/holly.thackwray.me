import { type } from './type';

/**
 * A [data-terminal] block in a window types its [data-command], then shows its [data-output].
 * The whole command takes about half a second, the time the window takes to grow, so reading
 * never waits on it.
 */
export function command(block) {
    const line = block.querySelector('[data-command]');
    const outputs = block.querySelectorAll('[data-output]');

    outputs.forEach((output) => output.removeAttribute('data-shown'));

    type(line, {
        delay: 80,
        pace: Math.min(18, 260 / line.textContent.trim().length),
        done: (caret) => {
            caret.remove();
            outputs.forEach((output) => output.setAttribute('data-shown', ''));
        },
    });
}

/** Types every block whose command shows in this window. */
export function commands(dialog) {
    dialog.querySelectorAll('[data-terminal]').forEach((block) => block.querySelector('[data-command]').checkVisibility() && command(block));
}

/** Opens an address the way a click on a link to it would, so a thought or the list opens as a window. */
function go(href) {
    const link = Object.assign(document.createElement('a'), { href, hidden: true });
    document.body.append(link);
    link.click();
    link.remove();
}

/** The panels of the desk, by the names `cd` takes. */
const PANELS = { '~': 'intro', hello: 'intro', steddle: 'steddle', projects: 'projects', contact: 'contact' };

/**
 * A prompt: the one along the bottom of a page window, or the greeting on the desk. Both take the same
 * commands, which open, list and close windows, move along the desk and talk to Hollsy. `close` closes
 * the window the prompt is in; the desk's has none.
 */
export function shell(element, close = null) {
    if (!element) {
        return;
    }

    const form = element.querySelector('form');
    const input = element.querySelector('input');
    const history = element.querySelector('[data-history]');
    const prompt = form.querySelector('[aria-hidden]');

    const print = (...lines) => {
        for (const line of lines) {
            const p = document.createElement('p');
            p.className = 'whitespace-pre-wrap text-muted';
            p.append(line);
            history.append(p);
        }

        scroll();
    };

    // The newest line stays in view: the window's history scrolls, and so does the desk's whole terminal.
    const scroll = () => {
        for (const box of [history, element]) {
            box.scrollTop = box.scrollHeight;
        }

        element.style.setProperty('--room', `${element.getBoundingClientRect().bottom - 44}px`);
        element.toggleAttribute('data-overflow', element.scrollHeight > element.clientHeight);
    };

    const cat = async (name) => {
        const file = name.replace(/^(\.\/|~\/)/, '');

        if (!file) {
            return print('usage: cat <file>');
        }

        if (/^readme(\.md)?$/i.test(file) || file === 'about') {
            return document.querySelector('[data-window="about"]')?.click() ?? location.assign('/about');
        }

        const project = document.querySelector(`[data-drag="detach"][data-window="${CSS.escape(file.toLowerCase())}"]`);

        if (project) {
            return project.click();
        }

        const slug = encodeURIComponent(file.replace(/^thoughts\//, '').replace(/\.md$/, ''));
        const response = await fetch(`/thought/${slug}`, { method: 'HEAD' }).catch(() => null);

        response?.ok ? go(`/thought/${slug}`) : print(`cat: ${file}: No such file or directory`);
    };

    const commands = {
        help: () =>
            print(
                'ls              list the thoughts',
                'cat <file>      read one, e.g. cat high-agency-with-ai.md',
                'cat README.md   about me',
                'read            read the open thought one word at a time',
                'open <project>  e.g. open glance',
                close ? 'cd ~            close this window' : 'cd <place>      steddle, projects, contact or ~',
                'subscribe       new thoughts by email, or the feed',
                'hollsy          ask Hollsy to do something',
                'clear, whoami and pwd work too.',
            ),
        ls: (arg) => (['', '.', 'thoughts', 'thoughts/'].includes(arg) ? go('/thoughts') : print(`ls: ${arg}: No such file or directory`)),
        cat,
        open: cat,
        less: cat,
        cd: (arg) => {
            const place = arg.replace(/\/$/, '').toLowerCase() || '~';

            if (place === 'thoughts') {
                return go('/thoughts');
            }

            if (close) {
                return close();
            }

            PANELS[place] ? go(`#${PANELS[place]}`) : print(`cd: no such file or directory: ${arg}`);
        },
        read: () => {
            const start = element.closest('dialog')?.querySelector('[data-reader]');
            start?.checkVisibility() ? start.click() : print('read: open a thought first, e.g. cat high-agency-with-ai.md');
        },
        subscribe: (arg) => {
            const form = document.querySelector('[data-subscribe]');
            form.elements.email.value = arg;

            if (!arg) {
                // Not opening /feed itself: Chrome shows a feed as raw XML.
                return print('usage: subscribe you@example.com', `Or the feed, for any feed reader: ${location.origin}/feed`);
            }

            form.checkValidity() ? (form.requestSubmit(), print('subscribe: sent. Confirm from your inbox.')) : print(`subscribe: ${arg}: not an email address`);
        },
        exit: () => (close ? close() : print('There is no leaving. Try cd contact.')),
        clear: () => history.replaceChildren(),
        whoami: () => print('holly'),
        pwd: () => print(`/Users/holly${location.pathname === '/' ? '' : location.pathname}`),
        sudo: (arg) => print(/^hollsy\b/.test(arg) ? 'hollsy is not in the sudoers file either. She is 32 pixels tall.' : 'holly is not in the sudoers file. This incident will be reported.'),
        hollsy: (arg) => {
            const [first = '', ...rest] = arg.split(/\s+/);
            // 'go away' is two words; it reaches her as one verb.
            const [verb, words] = first === 'go' && rest[0] === 'away' ? ['leave', rest.slice(1)] : [first, rest];
            const replies = { leave: 'hollsy: walked off. Reload to bring her back.', jump: 'hollsy: boing', dance: 'hollsy: dancing', sleep: 'hollsy: zzz', wake: 'hollsy: awake', fish: 'hollsy: casting', say: words.length ? '' : 'usage: hollsy say <words>' };

            if (!(verb in replies)) {
                return print('usage: hollsy jump | dance | sleep | wake | fish | go away | say <words>', 'On the desk: press H to drive her, click a letter to send her, throw her for a score.');
            }

            dispatchEvent(new CustomEvent('hollsy', { detail: { verb, text: words.join(' ') } }));
            replies[verb] && print(replies[verb]);
        },
    };

    // A click anywhere on the prompt puts the cursor in it, unless it was selecting text to copy.
    element.addEventListener('click', () => getSelection().isCollapsed && input.focus());

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        // An empty Enter takes the prompt's suggestion, like zsh's autosuggestions.
        const line = input.value.trim() || input.dataset.suggest || '';
        const [name, ...rest] = line.split(/\s+/);
        input.value = '';

        const echo = document.createElement('p');
        echo.append(prompt.cloneNode(true), line);
        history.append(echo);

        if (line) {
            (commands[name.toLowerCase()] ?? (() => print(`zsh: command not found: ${name}`, 'Try help.')))(rest.join(' '));
        }

        scroll();
    });
}

/**
 * In the front page window, any letter typed lands in its prompt, and in the thoughts window
 * the up and down arrows walk the list, opening each thought beside it.
 */
export function keys() {
    addEventListener('keydown', (event) => {
        const front = [...document.querySelectorAll('dialog.window:modal')].at(-1);

        if (!front || event.metaKey || event.ctrlKey || event.altKey || event.target.closest('input, textarea, select, [contenteditable]')) {
            return;
        }

        const list = front.querySelector('[data-notes-list]');

        if (list && ['ArrowDown', 'ArrowUp'].includes(event.key) && front.querySelector('[data-notes-pane]')?.checkVisibility()) {
            const entries = [...list.querySelectorAll('a')];
            const current = entries.findIndex((entry) => entry.getAttribute('aria-current') === 'true');
            const next = entries[Math.min(entries.length - 1, Math.max(0, current + (event.key === 'ArrowDown' ? 1 : -1)))];

            event.preventDefault();
            next.focus();
            next.click();

            return;
        }

        if (event.key.length === 1 && event.key !== ' ') {
            front.querySelector('[data-shell] input')?.focus();
        }
    });
}
