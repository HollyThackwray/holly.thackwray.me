const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Types an element's text out like a terminal, then leaves a blinking caret. `done` runs once
 * the last character is down, with the caret, at once when motion is reduced.
 */
export function type(element, { delay = 450, pace = 55, done = () => {} } = {}) {
    if (!element) {
        return;
    }

    const text = element.textContent.trim();
    const typed = document.createElement('span');
    const caret = document.createElement('span');

    element.setAttribute('aria-label', text);
    typed.setAttribute('aria-hidden', 'true');
    caret.className = 'caret';
    caret.setAttribute('aria-hidden', 'true');
    element.replaceChildren(typed, caret);
    element.style.visibility = 'visible';

    if (reduced.matches) {
        typed.textContent = text;
        done(caret);

        return;
    }

    let index = 0;

    const next = () => {
        typed.textContent = text.slice(0, ++index);

        if (index < text.length) {
            setTimeout(next, pace + Math.random() * pace * 1.3);
        } else {
            done(caret);
        }
    };

    setTimeout(next, delay);
}
