const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/** Types a [data-type] element's text out like a terminal, then leaves a blinking caret. */
export function type(element) {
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

        return;
    }

    let index = 0;

    const next = () => {
        typed.textContent = text.slice(0, ++index);

        if (index < text.length) {
            setTimeout(next, 55 + Math.random() * 70);
        }
    };

    setTimeout(next, 450);
}
