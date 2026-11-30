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

/** The prompt along the bottom of a page window: a few commands that open, list and close windows. */
export function shell(dialog) {
    const element = dialog.querySelector('[data-shell]');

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

        history.scrollTop = history.scrollHeight;
    };

    const cat = async (name) => {
        const file = name.replace(/^(\.\/|~\/)/, '');

        if (!file) {
            return print('usage: cat <file>');
        }

        if (/^readme(\.md)?$/i.test(file) || file === 'about') {
            return location.assign('/about');
        }

        const slug = encodeURIComponent(file.replace(/^thoughts\//, '').replace(/\.md$/, ''));
        const response = await fetch(`/thought/${slug}`, { method: 'HEAD' }).catch(() => null);

        response?.ok ? go(`/thought/${slug}`) : print(`cat: ${file}: No such file or directory`);
    };

    const commands = {
        help: () => print('ls              list the thoughts', 'cat <file>      read one, e.g. cat high-agency-with-ai.md', 'cat README.md   about me', 'cd ~            close this window', 'clear, whoami and pwd work too.'),
        ls: (arg) => (['', '.', 'thoughts', 'thoughts/'].includes(arg) ? go('/thoughts') : print(`ls: ${arg}: No such file or directory`)),
        cat,
        open: cat,
        less: cat,
        cd: (arg) => (['thoughts', 'thoughts/'].includes(arg) ? go('/thoughts') : dialog.querySelector('[data-close]').click()),
        exit: () => dialog.querySelector('[data-close]').click(),
        clear: () => history.replaceChildren(),
        whoami: () => print('holly'),
        pwd: () => print(`/Users/holly${location.pathname === '/' ? '' : location.pathname}`),
        sudo: () => print('holly is not in the sudoers file. This incident will be reported.'),
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const line = input.value.trim();
        const [name, ...rest] = line.split(/\s+/);
        input.value = '';

        const echo = document.createElement('p');
        echo.append(prompt.cloneNode(true), line);
        history.append(echo);

        if (line) {
            (commands[name.toLowerCase()] ?? (() => print(`zsh: command not found: ${name}`, 'Try help.')))(rest.join(' '));
        }

        history.scrollTop = history.scrollHeight;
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
