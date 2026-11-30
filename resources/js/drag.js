const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const THRESHOLD = 6;
const REACH = 140;
const OMEGA = (2 * Math.PI) / 0.55;
const DAMPING = 0.45;
const BREAK = 260;

/** Past the edge it pulls harder the further you go: (past * size * c) / (size + c * |past|). */
const resist = (past) => (past * REACH * 0.55) / (REACH + 0.55 * Math.abs(past));

/**
 * Every [data-drag] element can be grabbed with a mouse or pen. It's stuck to its spot, so it
 * stretches a little against growing resistance and wobbles back on an underdamped spring.
 * A [data-drag="detach"] element comes unstuck when pulled past BREAK, then follows the
 * pointer freely and stays wherever it's dropped.
 */
export function drag() {
    if (reduced.matches) {
        return;
    }

    for (const element of document.querySelectorAll('[data-drag]')) {
        const state = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, tilt: 0, held: false, moved: false, running: false, free: false };
        const detachable = element.dataset.drag === 'detach';
        let start = null;
        let last = performance.now();

        element.style.cursor = 'grab';
        element.addEventListener('dragstart', (event) => event.preventDefault());

        function frame(now) {
            const seconds = Math.min((now - last) / 1000, 1 / 30);
            last = now;

            state.vx += (OMEGA ** 2 * (state.tx - state.x) - 2 * DAMPING * OMEGA * state.vx) * seconds;
            state.vy += (OMEGA ** 2 * (state.ty - state.y) - 2 * DAMPING * OMEGA * state.vy) * seconds;
            state.x += state.vx * seconds;
            state.y += state.vy * seconds;
            state.tilt = Math.max(-6, Math.min(6, state.vx * 0.012));

            element.style.translate = `${state.x.toFixed(2)}px ${state.y.toFixed(2)}px`;
            element.style.rotate = `${state.tilt.toFixed(2)}deg`;
            element.style.scale = state.held ? '1.02' : '';

            const settled = !state.held && Math.abs(state.x - state.tx) + Math.abs(state.y - state.ty) + Math.abs(state.vx) + Math.abs(state.vy) < 0.05;

            if (settled) {
                state.running = false;
                element.style.rotate = element.style.scale = '';
                element.style.translate = state.free ? `${state.tx}px ${state.ty}px` : '';

                return;
            }

            requestAnimationFrame(frame);
        }

        element.addEventListener('pointerdown', (event) => {
            if (event.pointerType === 'touch' || event.button !== 0 || event.target.closest('input, textarea, select, button:not([data-drag])')) {
                return;
            }

            start = state.free
                ? { x: event.clientX - state.x, y: event.clientY - state.y }
                : { x: event.clientX - resistInverse(state.x), y: event.clientY - resistInverse(state.y) };
            state.moved = false;
        });

        addEventListener('pointermove', (event) => {
            if (!start) {
                return;
            }

            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;

            if (!state.moved && Math.hypot(dx, dy) < THRESHOLD) {
                return;
            }

            if (!state.moved) {
                state.moved = true;
                state.held = true;
                element.setPointerCapture?.(event.pointerId);
                element.style.cursor = 'grabbing';
                document.documentElement.style.userSelect = 'none';
                getSelection()?.removeAllRanges();
            }

            // Pulled hard enough, it pops off its spot and flies to the pointer, above the panels after it.
            if (detachable && !state.free && Math.hypot(dx, dy) > BREAK) {
                state.free = true;
                Object.assign(element.closest('section').style, { position: 'relative', zIndex: '30' });
                element.animate({ scale: ['1.2', '1.02'] }, { duration: 280, easing: 'ease-out' });
                element.dispatchEvent(new CustomEvent('detach', { bubbles: true }));
            }

            state.tx = state.free ? dx : resist(dx);
            state.ty = state.free ? dy : resist(dy);

            if (!state.running) {
                state.running = true;
                last = performance.now();
                requestAnimationFrame(frame);
            }
        });

        addEventListener('pointerup', () => {
            if (!start) {
                return;
            }

            start = null;
            state.held = false;

            if (!state.free) {
                state.tx = 0;
                state.ty = 0;
            }

            element.style.cursor = 'grab';
            document.documentElement.style.userSelect = '';
        });

        // A drag that moved isn't a click, so a dragged link or folder stays put.
        element.addEventListener('click', (event) => {
            if (state.moved) {
                event.preventDefault();
                event.stopImmediatePropagation();
                state.moved = false;
            }
        }, true);
    }
}

/** Grabbing it mid-wobble picks it up where it is instead of snapping it back first. */
function resistInverse(offset) {
    const capped = Math.max(-REACH * 0.95, Math.min(REACH * 0.95, offset));

    return (capped * REACH) / (0.55 * (REACH - Math.abs(capped)));
}
