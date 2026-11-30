/**
 * Steward's idles, ported from Steddle's studio: the mark's cap and body with two eyes. Pixel Hollsy plays them too.
 * Each idle is one short sequence on the [data-play] layers that ends where it began.
 */
const U = (units) => `${+(units * 3.125).toFixed(3)}%`;
const SETTLE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
const MOVE = 'cubic-bezier(0.77, 0, 0.175, 1)';
const RISE = 'cubic-bezier(0.33, 1, 0.68, 1)';
const FALL = 'cubic-bezier(0.32, 0, 0.67, 0)';

const hops = (heights, part = 1) => heights.flatMap((height, i) => [
    { offset: (i * 2 + 1) / (heights.length * 2 + 1), transform: `translateY(${U(-height * part)})`, easing: FALL },
    { offset: (i * 2 + 2) / (heights.length * 2 + 1), transform: 'translateY(0%)', easing: RISE },
]);
const lean = [
    { offset: 0, transform: 'rotate(0deg)', easing: MOVE }, { offset: 0.14, transform: 'rotate(-2.5deg)' }, { offset: 0.4, transform: 'rotate(-2.5deg)', easing: MOVE },
    { offset: 0.58, transform: 'rotate(2.5deg)' }, { offset: 0.84, transform: 'rotate(2.5deg)', easing: MOVE }, { offset: 1, transform: 'rotate(0deg)' },
];
const glance = (reach) => [
    { offset: 0, transform: 'translateX(0%)', easing: MOVE }, { offset: 0.14, transform: `translateX(${U(-reach)})` }, { offset: 0.4, transform: `translateX(${U(-reach)})`, easing: MOVE },
    { offset: 0.58, transform: `translateX(${U(reach)})` }, { offset: 0.84, transform: `translateX(${U(reach)})`, easing: MOVE }, { offset: 1, transform: 'translateX(0%)' },
];
const toss = (height, land) => [
    { offset: 0, transform: 'translateY(0%) rotate(0deg)', easing: RISE }, { offset: 0.08, transform: `translateY(${U(0.6)}) rotate(0deg)`, easing: RISE },
    { offset: 0.22, transform: `translateY(${U(-height * 0.65)}) rotate(30deg)`, easing: RISE },
    { offset: 0.46, transform: `translateY(${U(-height)}) rotate(200deg)`, easing: FALL }, { offset: land, transform: 'translateY(0%) rotate(360deg)', easing: RISE },
    { offset: land + 0.06, transform: `translateY(${U(0.5)}) rotate(360deg)`, easing: SETTLE }, { offset: 1, transform: 'translateY(0%) rotate(360deg)' },
];
const twice = (shut) => [
    { offset: 0, transform: 'scaleY(1)', easing: SETTLE }, { offset: 0.18, transform: `scaleY(${shut})`, easing: SETTLE }, { offset: 0.38, transform: 'scaleY(1)' },
    { offset: 0.5, transform: 'scaleY(1)', easing: SETTLE }, { offset: 0.68, transform: `scaleY(${shut})`, easing: SETTLE }, { offset: 0.88, transform: 'scaleY(1)' }, { offset: 1, transform: 'scaleY(1)' },
];
const cocked = [
    { offset: 0, transform: 'translateY(0%) rotate(0deg)', easing: SETTLE }, { offset: 0.12, transform: `translateY(${U(-0.6)}) rotate(-8deg)` }, { offset: 0.26, transform: `translateY(${U(-0.6)}) rotate(-8deg)`, easing: RISE },
    ...[1.7, 1.5, 1.2].flatMap((height, i) => [
        { offset: 0.31 + i * 0.1, transform: `translateY(${U(-0.6 - height)}) rotate(-8deg)`, easing: FALL },
        { offset: 0.36 + i * 0.1, transform: `translateY(${U(-0.6)}) rotate(-8deg)`, easing: RISE },
    ]),
    { offset: 0.88, transform: `translateY(${U(-0.6)}) rotate(-8deg)`, easing: SETTLE }, { offset: 1, transform: 'translateY(0%) rotate(0deg)' },
];

const STEWARD = {
    look: { ms: 2600, parts: { '.eyes-play': glance(2.6), '.cap-play': lean } },
    blink: { ms: 560, parts: { '.lid-play': twice(0.1) } },
    wink: { ms: 900, parts: {
        '.wink-play': [
            { offset: 0, transform: 'scaleY(1)', easing: SETTLE }, { offset: 0.22, transform: 'scaleY(0.12)' }, { offset: 0.56, transform: 'scaleY(0.12)', easing: SETTLE }, { offset: 0.8, transform: 'scaleY(1)' }, { offset: 1, transform: 'scaleY(1)' },
        ],
        '.cap-play': [
            { offset: 0, transform: 'translateY(0%) rotate(0deg)', easing: SETTLE }, { offset: 0.22, transform: `translateY(${U(0.3)}) rotate(3.5deg)` },
            { offset: 0.56, transform: `translateY(${U(0.3)}) rotate(3.5deg)`, easing: SETTLE }, { offset: 0.82, transform: 'translateY(0%) rotate(0deg)' }, { offset: 1, transform: 'translateY(0%) rotate(0deg)' },
        ],
    } },
    cheeky: { ms: 2400, parts: {
        '.lid-play': [
            { offset: 0, transform: 'translateY(0%) scaleY(1)', easing: SETTLE }, { offset: 0.1, transform: `translateY(${U(1.1)}) scaleY(0.55)` },
            { offset: 0.88, transform: `translateY(${U(1.1)}) scaleY(0.55)`, easing: SETTLE }, { offset: 1, transform: 'translateY(0%) scaleY(1)' },
        ],
        '.eyes-play': [
            { offset: 0, transform: 'translateX(0%)', easing: MOVE }, { offset: 0.12, transform: `translateX(${U(2.2)})` }, { offset: 0.62, transform: `translateX(${U(2.2)})`, easing: MOVE },
            { offset: 0.72, transform: 'translateX(0%)' }, { offset: 1, transform: 'translateX(0%)' },
        ],
        '.cap-play': cocked,
        '.wink-play': [
            { offset: 0, transform: 'scaleY(1)' }, { offset: 0.72, transform: 'scaleY(1)', easing: SETTLE }, { offset: 0.77, transform: 'scaleY(0.12)' },
            { offset: 0.86, transform: 'scaleY(0.12)', easing: SETTLE }, { offset: 0.93, transform: 'scaleY(1)' }, { offset: 1, transform: 'scaleY(1)' },
        ],
    } },
    trick: { ms: 1500, parts: {
        '.cap-play': toss(10, 0.82),
        '.eyes-play': [
            { offset: 0, transform: 'translateY(0%)', easing: RISE }, { offset: 0.46, transform: `translateY(${U(-1.4)})`, easing: FALL }, { offset: 0.82, transform: 'translateY(0%)' }, { offset: 1, transform: 'translateY(0%)' },
        ],
        '.lid-play': [
            { offset: 0, transform: 'scaleY(1)' }, { offset: 0.8, transform: 'scaleY(1)', easing: SETTLE }, { offset: 0.87, transform: 'scaleY(0.15)', easing: SETTLE }, { offset: 0.95, transform: 'scaleY(1)' }, { offset: 1, transform: 'scaleY(1)' },
        ],
    } },
    laugh: { ms: 1400, parts: {
        '.lid-play': [
            { offset: 0, transform: 'translateY(0%) scaleY(1)', easing: SETTLE }, { offset: 0.08, transform: `translateY(${U(-0.6)}) scaleY(0.42)` },
            { offset: 0.86, transform: `translateY(${U(-0.6)}) scaleY(0.42)`, easing: SETTLE }, { offset: 1, transform: 'translateY(0%) scaleY(1)' },
        ],
        '.cap-play': [{ offset: 0, transform: 'translateY(0%)', easing: RISE }, ...hops([1.8, 1.6, 1.2, 0.6]), { offset: 1, transform: 'translateY(0%)' }],
        '.eyes-play': [{ offset: 0, transform: 'translateY(0%)', easing: RISE }, ...hops([1.8, 1.6, 1.2, 0.6], 0.4), { offset: 1, transform: 'translateY(0%)' }],
    } },
    // The cap drops 8 units to hide him, lifts a crack, and his eyes peek one way and the other before he comes out.
    startle: { ms: 2800, parts: {
        '.cap-play': [
            { offset: 0, transform: 'translateY(0%)', easing: RISE }, { offset: 0.05, transform: `translateY(${U(-4.5)})` }, { offset: 0.14, transform: `translateY(${U(-4.5)})`, easing: FALL },
            { offset: 0.22, transform: `translateY(${U(8)})` }, { offset: 0.5, transform: `translateY(${U(8)})`, easing: SETTLE },
            { offset: 0.62, transform: `translateY(${U(6.2)})` }, { offset: 0.86, transform: `translateY(${U(6.2)})`, easing: SETTLE }, { offset: 1, transform: 'translateY(0%)' },
        ],
        '.eyes-play': [
            { offset: 0, transform: 'translate(0%, 0%) scale(1)', easing: RISE }, { offset: 0.05, transform: 'translate(0%, 0%) scale(1.22)' }, { offset: 0.14, transform: 'translate(0%, 0%) scale(1.22)', easing: FALL },
            { offset: 0.22, transform: `translate(0%, ${U(-2.2)}) scale(1)` }, { offset: 0.5, transform: `translate(0%, ${U(-2.2)}) scale(1)`, easing: SETTLE },
            { offset: 0.62, transform: 'translate(0%, 0%) scale(1)', easing: MOVE },
            { offset: 0.68, transform: `translate(${U(-1.8)}, 0%) scale(1)` }, { offset: 0.74, transform: `translate(${U(-1.8)}, 0%) scale(1)`, easing: MOVE },
            { offset: 0.8, transform: `translate(${U(1.8)}, 0%) scale(1)` }, { offset: 0.86, transform: `translate(${U(1.8)}, 0%) scale(1)`, easing: MOVE }, { offset: 1, transform: 'translate(0%, 0%) scale(1)' },
        ],
    } },
};


// Pixel Hollsy has a hat and eyes too, so she plays Steward's idles.
export const IDLES = { steward: STEWARD, hollsy: STEWARD };
export const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export const pick = (names, not) => {
    const pool = names.filter((name) => name !== not);

    return pool[Math.floor(Math.random() * pool.length)];
};

export const busy = (figure) => figure.getAnimations({ subtree: true }).some((animation) => animation.playState === 'running');

/** Plays an idle on a figure. One cut short starts the next from wherever each part stands, so nothing jumps. */
export function play(figure, sequence) {
    for (const layer of figure.querySelectorAll('[data-play]')) {
        const held = getComputedStyle(layer).transform;
        const from = held === 'none' ? null : held;
        const frames = sequence.parts[`.${layer.classList[1]}`];
        layer.getAnimations().forEach((animation) => animation.cancel());

        if (frames) {
            layer.animate(from ? [{ ...frames[0], transform: from }, ...frames.slice(1)] : frames, { duration: sequence.ms });
        } else if (from) {
            layer.animate([{ transform: from }, { transform: 'none' }], { duration: 220, easing: SETTLE });
        }
    }
}
