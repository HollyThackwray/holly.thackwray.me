const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * The timeline as a macOS Dock: icons swell under the pointer and push their neighbours
 * aside, and the bar grows with them. Minimised windows join and leave it (windows.js).
 */
export function dock(element) {
    if (!element) {
        return;
    }

    const MAX = 1.7;
    const REACH = 110;
    const scaleOf = new WeakMap();
    let pointer = null;
    let running = false;

    function frame() {
        const items = [...element.querySelectorAll('.dock-item')];
        const size = items[0].offsetWidth;
        let settled = true;

        const scales = items.map((item) => {
            const scale = scaleOf.get(item) ?? 1;
            const centre = item.offsetLeft + size / 2;
            const distance = pointer === null ? Infinity : Math.abs(pointer - centre);
            const target = distance < REACH ? 1 + (MAX - 1) * Math.cos((distance / REACH) * (Math.PI / 2)) ** 2 : 1;
            const next = scale + (target - scale) * 0.25;

            if (Math.abs(target - next) > 0.002) {
                settled = false;

                return next;
            }

            return target;
        });

        // Each icon widens by what it grew; its neighbours move aside so the row stays centred.
        const extra = scales.map((scale) => size * (scale - 1));
        const total = extra.reduce((sum, value) => sum + value, 0);
        let before = 0;

        items.forEach((item, i) => {
            scaleOf.set(item, scales[i]);
            item.style.setProperty('--s', scales[i].toFixed(3));
            item.style.setProperty('--x', `${(before + extra[i] / 2 - total / 2).toFixed(2)}px`);
            before += extra[i];
        });

        element.style.setProperty('--grow', `${(total / 2).toFixed(2)}px`);

        running = !settled;

        if (running) {
            requestAnimationFrame(frame);
        }
    }

    function start() {
        if (!running) {
            running = true;
            requestAnimationFrame(frame);
        }
    }

    element.addEventListener('pointermove', (event) => {
        if (reduced.matches || event.pointerType !== 'mouse') {
            return;
        }

        pointer = event.clientX - element.getBoundingClientRect().left;
        start();
    });

    element.addEventListener('pointerleave', () => {
        pointer = null;
        start();
    });
}
