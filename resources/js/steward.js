import { IDLES, busy, pick, play, reduced } from './stone';

const AT_REST = ['look', 'look', 'look', 'blink', 'blink', 'wink', 'laugh', 'cheeky', 'trick'];
const POKED = ['startle', 'cheeky', 'trick'];

/** Steward, Steddle's mascot: at rest he plays an idle every few seconds, and a poke startles him, makes him cheeky or gets a trick with his cap. */
export function steward(element) {
    if (!element) {
        return;
    }

    let last = null;
    let seen = true;
    let timer = null;

    const idle = (names) => play(element, IDLES.steward[(last = pick(names, last))]);

    function wait() {
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (seen && !document.hidden && !reduced.matches && !busy(element)) {
                idle(AT_REST);
            }

            wait();
        }, 2500 + Math.random() * 4500);
    }

    new IntersectionObserver(([entry]) => (seen = entry.isIntersecting)).observe(element);

    // On pointer-down, so he answers the moment he's touched; a keyboard press still reaches him as a click.
    element.addEventListener('pointerdown', () => !reduced.matches && (idle(POKED), wait()));
    element.addEventListener('click', (event) => event.detail === 0 && !reduced.matches && (idle(POKED), wait()));

    wait();
}
