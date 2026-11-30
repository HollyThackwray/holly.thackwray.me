import { IDLES, play, pick, reduced } from './stone';

const wide = matchMedia('(min-width: 64rem)');
const GRAVITY = 1800;
const AT_REST = ['look', 'look', 'blink', 'blink', 'wink', 'laugh', 'cheeky', 'trick'];

/**
 * Hollsy lives on the desk. She perches on the top of a letter in any [data-perch] heading and rides it as the track
 * moves, hops letter to letter, jumps between headings, dives into the water along the bottom and swims, and climbs
 * back out. Grab her and she follows the pointer from where you took her; let go and she falls, or flies as far as
 * you threw her, and lands on any letter she meets. Left alone long enough, she falls asleep.
 */
export function hollsy(element) {
    if (!element || reduced.matches) {
        return;
    }

    const figure = element.querySelector('.stone');
    const eyes = element.querySelector('.eyes');
    const context = document.createElement('canvas').getContext('2d');
    const range = document.createRange();
    const metrics = new Map();
    let letters = [];

    let state = 'swim';
    let x = 40;
    let y = 0;
    let vx = 0;
    let vy = 0;
    let dir = 1;
    let letter = null;
    let jump = null;
    let until = performance.now() + 2500;
    let input = performance.now();
    let rippled = 0;
    let poked = 0;
    let grab = null;
    let last = performance.now();

    const water = () => innerHeight - 84;
    const width = () => element.offsetWidth;
    // Her feet are the bottom row of the sprite.
    const feet = () => width();
    const ripple = (strength) => dispatchEvent(new CustomEvent('ripple', { detail: { x, y: water(), strength } }));
    const set = (next) => (element.dataset.state = state = next);

    function collect() {
        letters = [];

        for (const heading of document.querySelectorAll('[data-perch]')) {
            const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);

            while (walker.nextNode()) {
                [...walker.currentNode.data].forEach((character, i) => {
                    if (character.trim()) {
                        letters.push({ node: walker.currentNode, i, character, heading });
                    }
                });
            }
        }
    }

    /**
     * Where a letter's ink reaches highest, drawn once in its own font: how far down its box and how far across.
     * The top of a d is its stem, not the middle of its box.
     */
    function ink(character, style) {
        context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const measured = context.measureText(character);
        const across = Math.ceil(measured.width) + 8;
        const down = Math.ceil(measured.fontBoundingBoxAscent + measured.fontBoundingBoxDescent) + 8;
        context.canvas.width = across;
        context.canvas.height = down;
        context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        context.fillText(character, 4, 4 + measured.fontBoundingBoxAscent);
        const { data } = context.getImageData(0, 0, across, down);
        const inked = (column, row) => data[(row * across + column) * 4 + 3] > 120;

        for (let row = 0; row < down; row++) {
            const columns = [];

            for (let column = 0; column < across; column++) {
                if (inked(column, row) || (row + 2 < down && inked(column, row + 2))) {
                    columns.push(column);
                }
            }

            if (columns.some((column) => inked(column, row))) {
                return { left: (columns[0] + columns.at(-1)) / 2 - 4, top: row - 4, rise: measured.fontBoundingBoxAscent - row + 4, line: parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2 };
            }
        }

        return { left: measured.width / 2, top: measured.fontBoundingBoxAscent - measured.actualBoundingBoxAscent, rise: measured.actualBoundingBoxAscent, line: parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2 };
    }

    /** The top of a letter's ink on screen, from its font's own measurements, or null when she can't stand on it. */
    function spot(target) {
        range.setStart(target.node, target.i);
        range.setEnd(target.node, target.i + 1);
        const rect = range.getClientRects()[0];

        if (!rect || !rect.width) {
            return null;
        }

        const key = `${target.character}|${target.node.parentElement.className}`;

        if (!metrics.has(key)) {
            metrics.set(key, ink(target.character, getComputedStyle(target.node.parentElement)));
        }

        const { left, top, rise, line } = metrics.get(key);
        const point = { x: rect.left + left, y: rect.top + top };

        // Below a heading's first line she needs room to stand before the line above.
        if (rect.top - target.heading.getBoundingClientRect().top > 2 && line - rise < feet() * 0.85) {
            return null;
        }

        if (point.x < 24 || point.x > innerWidth - 24 || point.y < 48 || point.y > water() - 40) {
            return null;
        }

        // Nothing over the letter, such as an open window.
        const over = document.elementsFromPoint(point.x, point.y + 3).find((hit) => !element.contains(hit));

        return over && target.heading.contains(over) ? point : null;
    }

    function squash(frames, duration) {
        figure.animate(frames, { duration, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    }

    function leap(to, point, then) {
        const distance = Math.hypot(point.x - x, point.y - y);
        dir = point.x < x ? -1 : 1;
        jump = {
            from: { x, y },
            to,
            point,
            start: performance.now(),
            duration: Math.min(Math.max(240 + distance * 0.9, 280), 780),
            height: 16 + distance * 0.2 + Math.abs(point.y - y) * 0.5,
            then,
        };
        set('jump');
        squash([{ scale: '1 1' }, { scale: '0.9 1.12' }, { scale: '1 1' }], 220);
    }

    function land(target) {
        letter = target;
        jump = null;
        set('perch');
        until = performance.now() + 900 + Math.random() * 1800;
        squash([{ scale: '1.18 0.8' }, { scale: '0.96 1.05' }, { scale: '1 1' }], 280);
    }

    function fall(withX = 0, withY = 0) {
        vx = withX;
        vy = withY;
        letter = null;
        jump = null;
        set('fall');
    }

    function visible(except) {
        return letters.map((target) => ({ target, point: target.heading !== except && spot(target) })).filter((option) => option.point);
    }

    function decide(now) {
        if (now - input > 25000) {
            set('sleep');

            return;
        }

        const roll = Math.random();
        const along = letters.filter((target) => target.heading === letter.heading);
        const here = along.indexOf(letter);

        if (roll < 0.55) {
            const next = along[here + dir] ?? along[here - dir];
            const point = next && spot(next);

            if (point) {
                if (!along[here + dir]) {
                    dir = -dir;
                }

                return leap(next, point);
            }
        }

        if (roll < 0.72) {
            const options = visible(letter.heading);

            if (options.length) {
                const { target, point } = options[Math.floor(Math.random() * options.length)];

                return leap(target, point);
            }
        }

        if (roll < 0.84) {
            return leap(null, { x: Math.min(Math.max(x + dir * 80, 30), innerWidth - 30), y: water() }, () => {
                ripple(140);
                set('swim');
                until = now + 4000 + Math.random() * 5000;
            });
        }

        play(figure, IDLES.hollsy[pick(AT_REST)]);
        until = now + 2600 + Math.random() * 2000;
    }

    function frame(now) {
        const seconds = Math.min((now - last) / 1000, 0.05);
        last = now;
        const shown = wide.matches && !document.querySelector('dialog:modal');
        element.toggleAttribute('data-shown', shown);

        if (!shown) {
            requestAnimationFrame(frame);

            return;
        }

        if (state === 'perch' || state === 'sleep') {
            const point = spot(letter);

            if (!point) {
                fall();
            } else {
                ({ x, y } = point);

                if (state === 'perch' && now > until) {
                    decide(now);
                }
            }
        }

        if (state === 'jump') {
            const t = Math.min((now - jump.start) / jump.duration, 1);
            const point = (jump.to && spot(jump.to)) || jump.point;
            jump.point = point;
            x = jump.from.x + (point.x - jump.from.x) * t;
            y = jump.from.y + (point.y - jump.from.y) * t - jump.height * 4 * t * (1 - t);

            if (t === 1) {
                if (jump.then) {
                    jump.then();
                    jump = null;
                } else if (jump.to && spot(jump.to)) {
                    land(jump.to);
                } else {
                    fall();
                }
            }
        }

        if (state === 'fall') {
            const before = y;
            vy += GRAVITY * seconds;
            vx *= 0.995;
            x += vx * seconds;
            y += vy * seconds;

            if (x < 14 || x > innerWidth - 14) {
                x = Math.min(Math.max(x, 14), innerWidth - 14);
                vx *= -0.5;
            }

            // Falling onto a letter, she lands on it.
            const caught = vy > 0 && letters.find((target) => {
                const point = spot(target);

                return point && Math.abs(point.x - x) < 9 && before <= point.y && y >= point.y;
            });

            if (caught) {
                land(caught);
            } else if (y >= water()) {
                y = water();
                ripple(Math.min(60 + vy * 0.08, 200));
                set('swim');
                dir = vx < 0 ? -1 : 1;
                until = now + 3000 + Math.random() * 4000;
            }
        }

        if (state === 'swim') {
            x += dir * 34 * seconds;
            y = water() + Math.sin(now / 420) * 1.5;

            if (x < 30 || x > innerWidth - 30) {
                dir = x < 30 ? 1 : -1;
            }

            if (now - rippled > 320) {
                rippled = now;
                ripple(14);
            }

            if (now > until) {
                const nearest = visible().sort((a, b) => Math.abs(a.point.x - x) - Math.abs(b.point.x - x))[0];

                if (nearest && Math.abs(nearest.point.x - x) < 640) {
                    ripple(90);
                    leap(nearest.target, nearest.point);
                } else {
                    until = now + 2000;
                }
            }
        }

        // Whole pixels, so the sprite stays crisp; moving, she looks the way she's going.
        element.style.transform = `translate3d(${Math.round(x - width() / 2)}px, ${Math.round(y - feet())}px, 0)`;
        eyes.style.transform = ['jump', 'swim', 'fall'].includes(state) ? `translateX(${dir * 6.25}%)` : '';

        requestAnimationFrame(frame);
    }

    // Taken, she startles on the instant; a second poke soon after makes her laugh.
    element.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        element.setPointerCapture(event.pointerId);
        input = performance.now();
        play(figure, IDLES.hollsy[input - poked < 6000 ? 'laugh' : 'startle']);
        poked = input;
        grab = { from: state, letter, dx: event.clientX - x, dy: event.clientY - y, down: { x: event.clientX, y: event.clientY }, moved: false, trail: [] };
        jump = null;
        set('held');
    });

    element.addEventListener('pointermove', (event) => {
        if (!grab) {
            return;
        }

        grab.moved ||= Math.hypot(event.clientX - grab.down.x, event.clientY - grab.down.y) > 4;

        if (grab.moved) {
            x = event.clientX - grab.dx;
            y = event.clientY - grab.dy;
            grab.trail = [...grab.trail.filter((point) => event.timeStamp - point.t < 100), { x, y, t: event.timeStamp }];
        }
    });

    function release() {
        if (!grab) {
            return;
        }

        const { moved, trail, letter: held } = grab;
        grab = null;

        if (!moved) {
            return held && spot(held) ? land(held) : fall();
        }

        const first = trail[0];
        const lastPoint = trail.at(-1);
        const elapsed = first && lastPoint && lastPoint.t > first.t ? (lastPoint.t - first.t) / 1000 : 0;
        const speedX = elapsed ? (lastPoint.x - first.x) / elapsed : 0;
        const speedY = elapsed ? (lastPoint.y - first.y) / elapsed : 0;
        const near = Math.hypot(speedX, speedY) < 300 && visible().find(({ point }) => Math.hypot(point.x - x, point.y - y) < 24);

        return near ? land(near.target) : fall(Math.max(-2400, Math.min(2400, speedX)), Math.max(-2400, Math.min(2400, speedY)));
    }

    element.addEventListener('pointerup', release);
    element.addEventListener('pointercancel', release);

    // Any sign of life near her wakes her.
    const stir = (event) => {
        input = performance.now();

        if (state === 'sleep' && (!event.clientX || Math.hypot(event.clientX - x, event.clientY - y) < 160)) {
            set('perch');
            until = input + 1200;
            play(figure, IDLES.hollsy.blink);
        }
    };

    addEventListener('pointermove', stir);
    addEventListener('scroll', stir, { passive: true });
    addEventListener('keydown', stir);
    addEventListener('resize', () => metrics.clear());
    document.fonts.ready.then(() => metrics.clear());

    collect();
    y = water();
    set('swim');
    requestAnimationFrame(frame);
}
