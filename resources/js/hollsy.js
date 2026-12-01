import { LINES } from './hollsy-lines';
import { IDLES, pick, play, reduced } from './stone';

const wide = matchMedia('(min-width: 64rem)');
const GRAVITY = 1800;
const SPEED = 190;
const JUMP = 620;
const AT_REST = ['look', 'look', 'blink', 'blink', 'wink', 'laugh', 'cheeky', 'trick'];
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const number = new Intl.NumberFormat('nl-NL');
const chance = (odds) => Math.random() < odds;

/**
 * Hollsy, a pixel Holly, lives on the desk. She stands on the ink of the [data-perch] headings, on the project
 * folders and on Steward's cap; when the track moves she drops into the water and catches up once it's still. Left to herself she hops, swims, fishes, visits
 * Steward, talks and falls asleep. Grab her and throw her for a score, click a letter to send her there, or press H
 * to drive her. When a window opens she moves into its title bar and reads along, and the window's prompt takes
 * `hollsy` commands.
 */
export function hollsy(element) {
    if (!element || reduced.matches) {
        return;
    }

    const figure = element.querySelector('.stone');
    const eyes = element.querySelector('.eyes');
    const bubble = element.querySelector('[data-say]');
    const bobber = element.querySelector('[data-bobber]');
    const steward = document.querySelector('[data-steward]');
    const home = element.parentElement;
    const context = document.createElement('canvas').getContext('2d');
    const range = document.createRange();
    const metrics = new Map();
    const held = new Set();
    let targets = [];

    let mode = 'auto';
    let gone = false;
    let state = 'swim';
    let x = 40;
    let y = 0;
    let vx = 0;
    let vy = 0;
    let dir = 1;
    let ground = null;
    let jump = null;
    let jumps = 2;
    let diving = false;
    let ignore = null;
    let thrown = null;
    let bite = null;
    let room = null;
    let grab = null;
    let scrolled = -Infinity;
    let dizzy = 0;
    let until = performance.now() + 2500;
    let chat = performance.now() + 20000;
    let input = performance.now();
    let rippled = 0;
    let poked = 0;
    let pokes = 0;
    let konami = 0;
    let hush = null;
    let last = performance.now();
    let spans = [];
    let spannedAt = -1;

    const water = () => innerHeight - 84;
    const width = () => element.offsetWidth;
    // Her feet are the bottom row of the sprite.
    const feet = () => width();
    const ripple = (at, strength) => dispatchEvent(new CustomEvent('ripple', { detail: { x: at, y: water(), strength } }));
    const set = (next) => (element.dataset.state = state = next);
    const squash = (frames, duration) => figure.animate(frames, { duration, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    const moving = () => (held.has('d') ? 1 : 0) - (held.has('a') ? 1 : 0);

    /** Opens an address the way a click on a link to it would, so a thought opens as a window. */
    function go(href) {
        const link = Object.assign(document.createElement('a'), { href, hidden: true });
        document.body.append(link);
        link.click();
        link.remove();
    }

    function say(text, ms = 3400, href = null) {
        bubble.textContent = text;
        bubble.dataset.href = href ?? '';
        bubble.toggleAttribute('data-link', Boolean(href));
        bubble.setAttribute('data-shown', '');
        clearTimeout(hush);
        hush = setTimeout(() => bubble.removeAttribute('data-shown'), ms);
    }

    function chatter() {
        const pool = room ? LINES.window : state === 'swim' ? [...LINES.idle, ...LINES.water] : ground?.target.kind === 'letter' ? [...LINES.idle, ...LINES.letters] : LINES.idle;

        const guest = !room && chance(0.15) && pick([...document.querySelectorAll('[data-guest-line]')]);

        say(guest ? LINES.guest(guest.dataset.guestLine, guest.dataset.guestName) : chance(0.2) ? `Dutch word of the day: ${pick(LINES.dutch)}` : pick(pool), 4200);
    }

    function collect() {
        targets = [];

        for (const heading of document.querySelectorAll('[data-perch]')) {
            const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);

            while (walker.nextNode()) {
                [...walker.currentNode.data].forEach((character, i) => {
                    if (character.trim()) {
                        targets.push({ kind: 'letter', node: walker.currentNode, i, character, heading, clear: false, checked: -Infinity });
                    }
                });
            }
        }

        document.querySelectorAll('[data-drag="detach"]').forEach((folder) => targets.push({ kind: 'folder', element: folder, name: folder.textContent.trim() }));

        if (steward) {
            targets.push({ kind: 'steward', element: steward });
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
        const line = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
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
                return { left: (columns[0] + columns.at(-1)) / 2 - 4, top: row - 4, rise: measured.fontBoundingBoxAscent - row + 4, line };
            }
        }

        return { left: measured.width / 2, top: measured.fontBoundingBoxAscent - measured.actualBoundingBoxAscent, rise: measured.actualBoundingBoxAscent, line };
    }

    /** The top of a letter's ink on screen, with the width she can stand on, or null when she can't stand on it. */
    function letterSpan(target, now) {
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
        const point = { cx: rect.left + left, y: rect.top + top, left: rect.left - 3, right: rect.right + 3 };

        // Below a heading's first line she needs room to stand before the line above.
        if (rect.top - target.heading.getBoundingClientRect().top > 2 && line - rise < feet() * 0.85) {
            return null;
        }

        if (point.cx < 24 || point.cx > innerWidth - 24 || point.y < 48 || point.y > water() - 40) {
            return null;
        }

        // Nothing over the letter, such as a photo; checked now and then, since it rarely changes.
        if (now - target.checked > 400) {
            const over = document.elementsFromPoint(point.cx, point.y + 3).find((hit) => !element.contains(hit));
            target.clear = Boolean(over && target.heading.contains(over));
            target.checked = now;
        }

        return target.clear ? point : null;
    }

    /** Where she'd stand on a target now: its top, its middle and how far either way the top goes. */
    function span(target, now = performance.now()) {
        if (target.kind === 'letter') {
            return letterSpan(target, now);
        }

        const rect = (target.kind === 'folder' ? target.element.querySelector('svg') : target.element).getBoundingClientRect();

        if (!rect.width || rect.left < 0 || rect.right > innerWidth || rect.top < 48 || rect.top > water() - 40) {
            return null;
        }

        // A folder's front panel starts 15 of its 86 units down; Steward's cap tops out 4 of 32 down.
        const top = target.kind === 'folder' ? rect.top + (rect.height * 15) / 86 : rect.top + rect.height * 0.125;
        const inset = target.kind === 'folder' ? 2 : rect.width * 0.2;

        return { cx: rect.left + rect.width / 2, y: top, left: rect.left + inset, right: rect.right - inset };
    }

    /** Every surface on screen, measured once a frame. */
    function surfaces(now) {
        if (spannedAt !== now) {
            spans = targets.map((target) => ({ target, s: span(target, now) })).filter((entry) => entry.s);
            spannedAt = now;
        }

        return spans;
    }

    function leap(to, point, then) {
        const distance = Math.hypot(point.cx - x, point.y - y);
        dir = point.cx < x ? -1 : 1;
        ground = null;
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

    function land(target, ox, now) {
        ground = { target, ox };
        jump = null;
        vx = vy = 0;
        jumps = 2;
        set('perch');
        until = now + 900 + Math.random() * 1800;
        squash(diving ? [{ scale: '1.4 0.6' }, { scale: '0.9 1.1' }, { scale: '1 1' }] : [{ scale: '1.18 0.8' }, { scale: '0.96 1.05' }, { scale: '1 1' }], diving ? 380 : 280);
        diving = false;

        if (!score()) {
            if (target.kind === 'steward') {
                meet();
            } else if (target.kind === 'folder' && chance(0.4)) {
                say(LINES.folder(target.name));
            }
        }
    }

    function fall(withX = 0, withY = 0) {
        vx = withX;
        vy = withY;
        ground = null;
        jump = null;
        set('fall');
    }

    function splash(now) {
        y = water();
        ripple(x, diving ? 240 : Math.min(60 + vy * 0.08, 200));

        if (!score() && diving) {
            say(pick(LINES.dive), 1600);
        }

        diving = false;
        jumps = 2;
        dir = vx < 0 ? -1 : 1;
        vx = vy = 0;
        set('swim');
        until = now + 3000 + Math.random() * 4000;
    }

    /** A throw ends: how far she went across, against the best throw kept in this browser. */
    function score() {
        if (thrown === null) {
            return false;
        }

        const distance = Math.round(Math.abs(x - thrown));
        thrown = null;

        if (distance < 60) {
            return false;
        }

        let best = 0;

        try {
            best = Number(localStorage.getItem('hollsy-best')) || 0;

            if (distance > best) {
                localStorage.setItem('hollsy-best', String(distance));
            }
        } catch {}

        say(distance > best ? LINES.record(number.format(distance)) : LINES.score(number.format(distance), number.format(best)), 4000);

        return true;
    }

    /** On Steward's cap: he startles, she laughs. */
    function meet() {
        play(steward, IDLES.steward.startle);
        setTimeout(() => play(figure, IDLES.hollsy.laugh), 300);
        say(pick(LINES.steward), 2400);
    }

    /** The egg from Steward's studio: eight fast pokes and they swap hats. Eight more swap them back. */
    function swapHats() {
        if (!steward) {
            return;
        }

        const mine = figure.querySelector('.cap-play');
        const his = steward.querySelector('.cap-play');
        play(figure, IDLES.steward.trick);
        play(steward, IDLES.steward.trick);
        say(figure.hasAttribute('data-swapped') ? LINES.swapBack : LINES.swap, 2400);

        setTimeout(() => {
            [mine.innerHTML, his.innerHTML] = [his.innerHTML, mine.innerHTML];
            figure.toggleAttribute('data-swapped');
            steward.toggleAttribute('data-swapped');
        }, 600);
    }

    function fish(now) {
        if (room) {
            return say(LINES.fish.dry);
        }

        if (state !== 'swim') {
            return say(LINES.fish.land);
        }

        bite = { at: now + 2000 + Math.random() * 4000, until: 0 };
        set('fish');
    }

    function unfish(now) {
        bite = null;
        set('swim');
        until = now + 2500 + Math.random() * 2500;
    }

    /** Reel in: on a bite, she catches one of the thoughts on the desk, and a click on what she says opens it. */
    function reel(now) {
        if (state !== 'fish') {
            return;
        }

        if (!bite.until) {
            say(LINES.fish.early);
        } else {
            const link = pick([...document.querySelectorAll('#thoughts li a')]);
            const title = link?.querySelector('span')?.textContent.trim();

            if (title) {
                say(LINES.fish.caught(title), 6000, link.href);
            }

            play(figure, IDLES.hollsy.cheeky);
        }

        unfish(now);
    }

    function hop() {
        if (['perch', 'swim', 'fish'].includes(state)) {
            if (state !== 'perch') {
                ripple(x, 70);
            }

            bite = null;
            // Out of the water she launches like a dolphin, high enough to reach the top heading.
            fall(moving() * SPEED, state === 'perch' ? -JUMP : -Math.sqrt(2 * GRAVITY * Math.max(water() - 170, 120)));
            jumps = 1;
            squash([{ scale: '0.9 1.12' }, { scale: '1 1' }], 220);
        } else if (state === 'fall' && jumps > 0) {
            jumps = 0;
            vy = -JUMP * 0.85;
            figure.animate([{ rotate: '0deg' }, { rotate: `${dir * 360}deg` }], { duration: 380, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
        }
    }

    function dive() {
        if (state === 'fall' && !diving) {
            diving = true;
            vy = 1500;
            vx *= 0.2;
        } else if (state === 'perch') {
            // Drop through what she's standing on.
            ignore = { target: ground.target, below: y + 14 };
            fall(0, 80);
        }
    }

    function drive(on) {
        mode = on ? 'drive' : 'auto';
        held.clear();
        say(on ? LINES.drive.on : LINES.drive.off, on ? 6000 : 2400);

        if (on && ['jump', 'sleep'].includes(state)) {
            fall();
        }

        if (on && state === 'fish') {
            unfish(performance.now());
        }

        until = performance.now() + 1500;
    }

    function decide(now) {
        if (now - input > 25000) {
            return set('sleep');
        }

        if (now > chat) {
            chat = now + 18000 + Math.random() * 14000;
            chatter();
        }

        const roll = Math.random();
        const options = surfaces(now).filter(({ target, s }) => target !== ground.target && Math.abs(s.cx - x) < 700);

        if (roll < 0.5 && ground.target.kind === 'letter') {
            const along = targets.filter((target) => target.heading === ground.target.heading);
            const here = along.indexOf(ground.target);
            const next = along[here + dir] ?? along[here - dir];
            const point = next && span(next, now);

            if (point) {
                if (!along[here + dir]) {
                    dir = -dir;
                }

                return leap(next, point);
            }
        }

        const friend = options.find(({ target }) => target.kind === 'steward');

        if (roll > 0.5 && roll < 0.56 && friend) {
            return leap(friend.target, friend.s);
        }

        if (roll < 0.72 && options.length) {
            const { target, s } = pick(options);

            return leap(target, s);
        }

        if (roll < 0.84) {
            return leap(null, { cx: Math.min(Math.max(x + dir * 80, 30), innerWidth - 30), y: water() }, () => splash(now));
        }

        play(figure, IDLES.hollsy[pick(AT_REST)]);
        until = now + 2600 + Math.random() * 2000;
    }

    /** A window opened: she moves into its title bar and walks along it beside the title while you read. */
    function enter(dialog, now) {
        const bar = dialog.firstElementChild;
        dialog.append(element);
        element.setAttribute('data-in-window', '');
        room = { dialog, bar, title: bar.lastElementChild, lx: bar.clientWidth - 40, walk: 0, until: now + 1200 };
        grab = jump = bite = null;
        held.clear();
        set('read');

        if (chance(0.5)) {
            setTimeout(() => room?.dialog === dialog && say(pick(LINES.window)), 900);
        }
    }

    function leave() {
        home.append(element);
        element.removeAttribute('data-in-window');
        room = null;
        fall();
    }

    function read(now, seconds) {
        const bar = room.bar.getBoundingClientRect();
        const max = room.bar.clientWidth - 14 - width() / 2;
        const min = Math.min(max, room.title.getBoundingClientRect().right - bar.left + 14 + width() / 2);

        if (state === 'read' && now > room.until) {
            room.walk = room.walk ? 0 : chance(0.5) ? -1 : 1;
            room.until = now + (room.walk ? 1200 + Math.random() * 2000 : 2500 + Math.random() * 4500);

            if (!room.walk && chance(0.3)) {
                play(figure, IDLES.hollsy[pick(AT_REST)]);
            }

            if (now > chat) {
                chat = now + 20000 + Math.random() * 15000;
                say(pick(LINES.window));
            }
        }

        if (state === 'read') {
            room.lx += room.walk * 22 * seconds;

            if (room.lx < min || room.lx > max) {
                room.walk = -room.walk;
                room.lx = Math.min(max, Math.max(min, room.lx));
            }

            dir = room.walk || dir;
        }

        element.style.transform = `translate3d(${Math.round(room.lx - width() / 2)}px, ${room.bar.offsetHeight - 1 - feet()}px, 0)`;
        eyes.style.transform = room.walk && state === 'read' ? `translateX(${dir * 6.25}%)` : '';
    }

    function frame(now) {
        // Gone, she walks off on her own animation and the loop stops.
        if (gone) {
            return;
        }

        const seconds = Math.min((now - last) / 1000, 0.05);
        last = now;
        const front = [...document.querySelectorAll('dialog.window:modal')].at(-1);
        element.toggleAttribute('data-shown', wide.matches);

        if (!wide.matches) {
            return requestAnimationFrame(frame);
        }

        if (front && room?.dialog !== front) {
            enter(front, now);
        } else if (!front && room) {
            leave();
        }

        if (room) {
            read(now, seconds);

            return requestAnimationFrame(frame);
        }

        // While the page slides she doesn't ride it: she lets go into the water, and catches up once it's still.
        const sliding = mode === 'auto' && now - scrolled < 120;

        if (sliding) {
            until = Math.max(until, now + 3500);
        }

        if (state === 'perch' || state === 'sleep') {
            const s = !sliding && span(ground.target, now);

            if (!s) {
                fall();
            } else {
                x = s.cx + ground.ox;
                y = s.y;

                if (mode === 'drive') {
                    walk(now, seconds);
                } else if (state === 'perch' && now > until) {
                    decide(now);
                }
            }
        }

        if (state === 'jump') {
            const t = Math.min((now - jump.start) / jump.duration, 1);
            jump.to = sliding ? null : jump.to;
            const point = (jump.to && span(jump.to, now)) || jump.point;
            jump.point = point;
            x = jump.from.x + (point.cx - jump.from.x) * t;
            y = jump.from.y + (point.y - jump.from.y) * t - jump.height * 4 * t * (1 - t);

            if (t === 1) {
                if (jump.then) {
                    jump.then();
                } else if (jump.to && span(jump.to, now)) {
                    land(jump.to, 0, now);
                } else {
                    fall();
                }
            }
        }

        if (state === 'fall') {
            airborne(now, seconds);
        }

        if (state === 'swim' || state === 'fish') {
            swim(now, seconds);
        }

        bubble.dataset.side = x < 140 ? 'left' : x > innerWidth - 140 ? 'right' : '';
        element.dataset.dir = dir < 0 ? 'left' : 'right';
        // Whole pixels, so the sprite stays crisp; moving, she looks the way she's going.
        element.style.transform = `translate3d(${Math.round(x - width() / 2)}px, ${Math.round(y - feet())}px, 0)`;
        eyes.style.transform = ['jump', 'swim', 'fall'].includes(state) || (state === 'perch' && moving()) ? `translateX(${dir * 6.25}%)` : '';

        requestAnimationFrame(frame);
    }

    /** Driven along what she stands on: a step down she takes, a letter taller than her knees is a wall. */
    function walk(now, seconds) {
        const move = moving();

        if (!move) {
            return;
        }

        dir = move;
        const next = x + move * SPEED * seconds;
        const under = surfaces(now).filter(({ target, s }) => target !== ignore?.target && s.left <= next && next <= s.right);
        const step = under.filter(({ s }) => s.y >= y - 9 && s.y <= y + 6).sort((a, b) => Math.abs(a.s.y - y) - Math.abs(b.s.y - y))[0];

        if (step) {
            ground = { target: step.target, ox: next - step.s.cx };
            x = next;
            y = step.s.y;
        } else if (!under.some(({ s }) => s.y < y - 9 && s.y > y - feet() * 1.5)) {
            x = next;
            fall(move * SPEED, 0);
        }
    }

    function airborne(now, seconds) {
        if (mode === 'drive') {
            vx += (moving() * SPEED - vx) * Math.min(1, seconds * 8);
        } else {
            vx *= 0.995;
        }

        const before = y;
        vy += GRAVITY * seconds;
        x += vx * seconds;
        y += vy * seconds;

        if (x < 14 || x > innerWidth - 14) {
            x = Math.min(Math.max(x, 14), innerWidth - 14);
            vx *= -0.5;
        }

        if (ignore && y > ignore.below) {
            ignore = null;
        }

        // Falling onto anything she can stand on, she lands on the first top she crosses.
        if (vy > 0) {
            const hit = surfaces(now)
                .filter(({ target, s }) => target !== ignore?.target && s.left <= x && x <= s.right && before <= s.y + 1 && y >= s.y)
                .sort((a, b) => a.s.y - b.s.y)[0];

            if (hit) {
                y = hit.s.y;

                return land(hit.target, x - hit.s.cx, now);
            }
        }

        if (y >= water()) {
            splash(now);
        }
    }

    function swim(now, seconds) {
        if (mode === 'drive' && state === 'swim') {
            dir = moving() || dir;
            x += moving() * SPEED * 0.6 * seconds;
        } else if (state === 'swim') {
            x += dir * 34 * seconds;
        }

        y = water() + Math.sin(now / 420) * 1.5;

        if (x < 30 || x > innerWidth - 30) {
            x = Math.min(Math.max(x, 30), innerWidth - 30);
            dir = x <= 30 ? 1 : -1;
        }

        if (state === 'swim' && now - rippled > 320 && (mode === 'auto' || moving())) {
            rippled = now;
            ripple(x, 14);
        }

        if (state === 'fish') {
            const float = x + dir * (width() / 2 + 44);

            if (!bite.until && now > bite.at) {
                bite.until = now + 1400;
                bobber.animate([{ translate: '0 0' }, { translate: '0 4px' }, { translate: '0 1px' }, { translate: '0 4px' }, { translate: '0 0' }], { duration: 1400 });
                ripple(float, 50);
                say(LINES.fish.bite, 1400);
            } else if (bite.until && now > bite.until) {
                say(LINES.fish.miss);
                unfish(now);
            }

            return;
        }

        if (mode === 'auto' && now > until) {
            if (chance(0.3)) {
                return fish(now);
            }

            if (now > chat) {
                chat = now + 18000 + Math.random() * 14000;
                chatter();
            }

            const nearest = surfaces(now).sort((a, b) => Math.abs(a.s.cx - x) - Math.abs(b.s.cx - x))[0];

            if (nearest && Math.abs(nearest.s.cx - x) < 640) {
                ripple(x, 90);
                leap(nearest.target, nearest.s);
            } else {
                until = now + 2000;
            }
        }
    }

    /** The prompt in a window takes `hollsy` commands. */
    function command({ verb, text }) {
        const now = performance.now();
        input = now;

        if (gone) {
            return;
        }

        if (verb === 'leave') {
            goAway();
        } else if (verb === 'jump') {
            room ? squash([{ translate: '0 0' }, { translate: '0 -14px' }, { translate: '0 0' }], 420) : hop();
        } else if (verb === 'dance') {
            figure.animate([{ rotate: '0deg' }, { rotate: '-12deg' }, { rotate: '12deg' }, { rotate: '-12deg' }, { rotate: '12deg' }, { rotate: '0deg' }], { duration: 1400 });
            play(figure, IDLES.hollsy.laugh);
            say(LINES.dance, 1400);
        } else if (verb === 'sleep' && ['perch', 'read'].includes(state)) {
            set('sleep');
        } else if (verb === 'wake' && state === 'sleep') {
            wake(now);
        } else if (verb === 'fish') {
            fish(now);
        } else if (verb === 'say' && text) {
            say(text.slice(0, 80), 4000);
        }
    }

    /** Told to go away, she says so, walks off the nearer edge and stays gone until the page reloads. */
    function goAway() {
        gone = true;
        grab = null;
        mode = 'auto';
        held.clear();
        bubble.removeAttribute('data-shown');
        dir = x < innerWidth / 2 ? -1 : 1;
        element.dataset.dir = dir < 0 ? 'left' : 'right';
        say(pick(LINES.leave), 1800);

        setTimeout(() => {
            bubble.removeAttribute('data-shown');
            const distance = (dir < 0 ? x : innerWidth - x) + 48;
            const steps = Array.from({ length: 9 }, (_, i) => ({ translate: `${(dir * distance * i) / 8}px ${i % 2 ? -3 : 0}px` }));
            figure.animate(steps, { duration: Math.max(900, (distance / (SPEED * 2.5)) * 1000), easing: 'linear', fill: 'forwards' }).finished.then(() => {
                element.style.display = 'none';
            });
        }, 1600);
    }

    function wake(now) {
        set(room ? 'read' : 'perch');
        until = now + 1200;
        play(figure, IDLES.hollsy.blink);

        if (chance(0.5)) {
            say(pick(LINES.woke), 2400);
        }
    }

    function eightBit() {
        if (!document.getElementById('eight-bit')) {
            document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" class="absolute" aria-hidden="true"><filter id="eight-bit" x="0" y="0" width="1" height="1">
                <feFlood x="3" y="3" width="1" height="1"/><feComposite width="6" height="6"/><feTile result="grid"/>
                <feComposite in="SourceGraphic" in2="grid" operator="in"/><feMorphology operator="dilate" radius="3"/>
                <feComponentTransfer><feFuncR type="discrete" tableValues="0 .33 .66 1"/><feFuncG type="discrete" tableValues="0 .33 .66 1"/><feFuncB type="discrete" tableValues="0 .33 .66 1"/></feComponentTransfer>
            </filter></svg>`);
        }

        document.documentElement.setAttribute('data-eight-bit', '');
        say(LINES.konami, 4000);
        setTimeout(() => document.documentElement.removeAttribute('data-eight-bit'), 10000);
    }

    // Taken, she startles on the instant; a second poke soon after makes her laugh, and eight fast ones swap hats.
    element.addEventListener('pointerdown', (event) => {
        const now = performance.now();
        event.preventDefault();

        if (event.target.closest('[data-bobber]')) {
            return reel(now);
        }

        input = now;
        pokes = now - poked < 450 ? pokes + 1 : 1;

        if (pokes >= 8) {
            pokes = 0;
            swapHats();
        } else {
            play(figure, IDLES.hollsy[now - poked < 6000 ? 'laugh' : 'startle']);

            if (pokes === 1 && chance(0.4)) {
                say(pick(LINES.poked), 1800);
            }
        }

        poked = now;

        if (state === 'sleep') {
            wake(now);
        }

        if (room) {
            return;
        }

        if (state === 'fish') {
            unfish(now);
        }

        element.setPointerCapture(event.pointerId);
        grab = { ground, dx: event.clientX - x, dy: event.clientY - y, down: { x: event.clientX, y: event.clientY }, moved: false, trail: [] };
        jump = null;
        set('held');
    });

    // Shaken, not thrown: five sharp turns within a second leave her seeing stars for a few seconds.
    function shake(event) {
        const dir = Math.sign(event.movementX);

        if (!dir || Math.abs(event.movementX) < 3) {
            return;
        }

        if (grab.dir && dir !== grab.dir) {
            grab.turns = [...(grab.turns ?? []).filter((t) => event.timeStamp - t < 1000), event.timeStamp];

            if (grab.turns.length >= 5 && !element.hasAttribute('data-dizzy')) {
                grab.turns = [];
                element.setAttribute('data-dizzy', '');
                play(figure, IDLES.hollsy.startle);
                say(pick(LINES.dizzy), 2600);
                clearTimeout(dizzy);
                dizzy = setTimeout(() => element.removeAttribute('data-dizzy'), 3500);
            }
        }

        grab.dir = dir;
    }

    element.addEventListener('pointermove', (event) => {
        if (!grab) {
            return;
        }

        grab.moved ||= Math.hypot(event.clientX - grab.down.x, event.clientY - grab.down.y) > 4;

        if (grab.moved) {
            x = event.clientX - grab.dx;
            y = event.clientY - grab.dy;
            grab.trail = [...grab.trail.filter((point) => event.timeStamp - point.t < 100), { x, y, t: event.timeStamp }];
            shake(event);
        }
    });

    function release() {
        if (!grab) {
            return;
        }

        const now = performance.now();
        const { moved, trail, ground: was } = grab;
        grab = null;

        if (!moved) {
            return was && span(was.target, now) ? land(was.target, was.ox, now) : fall();
        }

        const first = trail[0];
        const end = trail.at(-1);
        const elapsed = first && end && end.t > first.t ? (end.t - first.t) / 1000 : 0;
        const speedX = elapsed ? (end.x - first.x) / elapsed : 0;
        const speedY = elapsed ? (end.y - first.y) / elapsed : 0;
        const near = Math.hypot(speedX, speedY) < 300 && surfaces(now).find(({ s }) => Math.hypot(s.cx - x, s.y - y) < 24);

        if (near) {
            return land(near.target, 0, now);
        }

        if (Math.hypot(speedX, speedY) > 350) {
            thrown = x;

            if (chance(0.5)) {
                say(pick(LINES.thrown), 1400);
            }
        }

        fall(Math.max(-2400, Math.min(2400, speedX)), Math.max(-2400, Math.min(2400, speedY)));
    }

    element.addEventListener('pointerup', release);
    element.addEventListener('pointercancel', release);

    // What she says can be clicked when it names a thought, without picking her up.
    bubble.addEventListener('pointerdown', (event) => event.stopPropagation());
    bubble.addEventListener('click', () => bubble.dataset.href && go(bubble.dataset.href));

    // Click a letter and she goes there.
    document.addEventListener('click', (event) => {
        const heading = event.target.closest('[data-perch]');
        const now = performance.now();

        if (gone || !heading || mode !== 'auto' || room || grab || !['perch', 'swim', 'fish', 'sleep'].includes(state)) {
            return;
        }

        for (const target of targets) {
            if (target.heading !== heading) {
                continue;
            }

            range.setStart(target.node, target.i);
            range.setEnd(target.node, target.i + 1);
            const rect = range.getClientRects()[0];
            const s = rect && rect.left <= event.clientX && event.clientX <= rect.right && rect.top <= event.clientY && event.clientY <= rect.bottom && span(target, now);

            if (s) {
                input = now;
                bite = null;

                return leap(target, s);
            }
        }
    });

    // A folder pulled off its spot drops her if she's standing on it.
    document.addEventListener('detach', (event) => {
        if (ground?.target.element === event.target) {
            fall(0, -200);
            say(pick(LINES.detached), 2000);
        }
    });

    addEventListener('hollsy', (event) => command(event.detail));
    addEventListener('guestbook', () => mode === 'auto' && !room && say(LINES.signed, 3000));
    addEventListener('zoom', (event) => say(pick(event.detail.reset ? LINES.zoom.back : LINES.zoom.bigger), 2800));

    addEventListener('keydown', (event) => {
        const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
        konami = key === KONAMI[konami] ? konami + 1 : key === KONAMI[0] ? 1 : 0;

        if (konami === KONAMI.length) {
            konami = 0;
            eightBit();
        }

        input = performance.now();

        if (state === 'sleep' && !room) {
            wake(input);
        }

        if (gone || event.metaKey || event.ctrlKey || event.altKey || event.target.closest('input, textarea, select, [contenteditable]') || room || !wide.matches) {
            return;
        }

        if (key === 'h' && !event.repeat) {
            return drive(mode === 'auto');
        }

        if (mode !== 'drive') {
            return;
        }

        if (key === 'Escape') {
            drive(false);
        } else if (key === 'a' || key === 'd') {
            held.add(key);
        } else if (key === ' ' || key === 'w') {
            event.preventDefault();

            if (!event.repeat) {
                hop();
            }
        } else if (key === 's') {
            dive();
        } else if (key === 'f') {
            state === 'fish' ? reel(input) : fish(input);
        }
    });

    addEventListener('keyup', (event) => held.delete(event.key.toLowerCase()));
    addEventListener('blur', () => held.clear());

    // Any sign of life near her wakes her.
    const stir = (event) => {
        input = performance.now();

        if (state === 'sleep' && !room && (!event.clientX || Math.hypot(event.clientX - x, event.clientY - y) < 160)) {
            wake(input);
        }
    };

    addEventListener('pointermove', stir);
    addEventListener('scroll', (event) => {
        scrolled = performance.now();
        stir(event);
    }, { passive: true });
    addEventListener('resize', () => metrics.clear());
    document.fonts.ready.then(() => metrics.clear());

    collect();
    y = water();
    set('swim');
    requestAnimationFrame(frame);

    try {
        if (!sessionStorage.getItem('hollsy-hello')) {
            sessionStorage.setItem('hollsy-hello', '1');
            setTimeout(() => !room && mode === 'auto' && say(LINES.hello[0], 5000), 4000);
        }
    } catch {}
}
