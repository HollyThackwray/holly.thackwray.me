const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');

/**
 * The pointer is a light: it springs after the cursor (critically damped, so no overshoot),
 * and every [data-cast] element throws its shadow away from it.
 */
export function light() {
    const casters = [...document.querySelectorAll('[data-cast]')];

    if (!casters.length) {
        return;
    }

    const omega = (2 * Math.PI) / 0.5;
    const lamp = { x: innerWidth * 0.2, y: innerHeight * 0.2, vx: 0, vy: 0 };
    let target = null;
    let last = performance.now();

    addEventListener('pointermove', (event) => {
        if (pointer.matches && !reduced.matches) {
            target = { x: event.clientX, y: event.clientY };
        }
    });

    function cast() {
        for (const caster of casters) {
            const rect = caster.getBoundingClientRect();

            if (rect.right < 0 || rect.left > innerWidth) {
                continue;
            }

            const dx = rect.left + rect.width / 2 - lamp.x;
            const dy = rect.top + rect.height / 2 - lamp.y;
            const reach = Math.hypot(dx, dy) || 1;
            const length = Math.min(reach * 0.02, 16);
            const x = (dx / reach) * length;
            const y = (dy / reach) * length;
            const blur = 8 + Math.min(reach * 0.015, 20);

            if (caster.dataset.cast === 'text') {
                caster.style.textShadow = `${x.toFixed(1)}px ${y.toFixed(1)}px ${blur.toFixed(1)}px var(--color-shadow)`;
            } else {
                caster.style.boxShadow = `${x.toFixed(1)}px ${(y + 6).toFixed(1)}px ${(blur * 2.4).toFixed(1)}px var(--color-shadow)`;
            }
        }
    }

    function frame(now) {
        const seconds = Math.min((now - last) / 1000, 1 / 30);
        last = now;

        if (target) {
            lamp.vx += (omega ** 2 * (target.x - lamp.x) - 2 * omega * lamp.vx) * seconds;
            lamp.vy += (omega ** 2 * (target.y - lamp.y) - 2 * omega * lamp.vy) * seconds;
            lamp.x += lamp.vx * seconds;
            lamp.y += lamp.vy * seconds;
        }

        cast();
        requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}
