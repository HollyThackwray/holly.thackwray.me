const wide = matchMedia('(min-width: 64rem)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * From 64rem up the page scrolls vertically as usual, and the track moves sideways by the
 * same distance, so the wheel, trackpad, keyboard and scrollbar all keep working.
 */
export function horizontal(scroller) {
    if (!scroller) {
        return;
    }

    const viewport = scroller.querySelector('[data-viewport]');
    const track = scroller.querySelector('[data-track]');
    const floats = [...track.querySelectorAll('[data-float]')].map((element) => ({
        element,
        depth: Number(element.dataset.float),
        rest: 0,
    }));

    const timeline = document.querySelector('[data-timeline]');
    const fill = timeline?.querySelector('[data-timeline-fill]');
    const ticks = [...(timeline?.querySelectorAll('[data-tick]') ?? [])].map((element) => ({
        element,
        panel: document.querySelector(element.getAttribute('href')),
        rest: 0,
    }));

    let distance = 0;
    let current = 0;
    let last = performance.now();

    const panels = [...track.querySelectorAll('section')];
    const rests = new Map();
    const restOf = (panel) => rests.get(panel) ?? 0;

    function measure() {
        floats.forEach((float) => (float.element.style.transform = ''));

        if (!wide.matches) {
            scroller.style.height = '';
            track.style.transform = '';
            distance = 0;
            current = 0;

            return;
        }

        distance = Math.max(track.scrollWidth - innerWidth, 0);
        scroller.style.height = `${distance + innerHeight}px`;

        // Measured with the track unmoved: mid-glide, its transform and `current` can disagree.
        // A panel is at rest when it's centred on screen, or as close as the track's ends allow.
        const moved = track.style.transform;
        track.style.transform = 'none';
        const origin = track.getBoundingClientRect().left;

        for (const panel of panels) {
            const rect = panel.getBoundingClientRect();
            rests.set(panel, Math.max(0, Math.min(rect.left - origin + rect.width / 2 - innerWidth / 2, distance)));
        }

        track.style.transform = moved;

        for (const tick of ticks) {
            tick.rest = restOf(tick.panel);
            tick.element.style.left = `${distance ? (tick.rest / distance) * 100 : 0}%`;
        }

        // A float sits where it was designed when its panel is the one scrolled to.
        for (const float of floats) {
            float.rest = restOf(float.element.closest('section'));
        }
    }

    function frame(now) {
        const seconds = Math.min((now - last) / 1000, 0.1);
        last = now;

        if (wide.matches) {
            const target = Math.min(Math.max(scrollY, 0), distance);

            current = reduced.matches ? target : current + (target - current) * (1 - Math.exp(-seconds * 9));

            if (Math.abs(target - current) < 0.1) {
                current = target;
            }

            track.style.transform = `translate3d(${-current}px, 0, 0)`;

            if (fill && distance) {
                fill.style.transform = `scaleX(${current / distance})`;

                const active = ticks.findLast((tick) => tick.rest <= current + 1);
                ticks.forEach((tick) => tick.element.toggleAttribute('data-active', tick === active));
            }

            if (!reduced.matches) {
                for (const float of floats) {
                    // Clamped to a screen's width, so a photo inside its frame never shows its edge.
                    const offset = Math.max(-innerWidth, Math.min(innerWidth, float.rest - current));
                    float.element.style.transform = `translate3d(${-offset * float.depth}px, ${offset * float.depth * 0.35}px, 0)`;
                }
            }
        }

        requestAnimationFrame(frame);
    }

    function go(panel, smooth) {
        if (wide.matches) {
            scrollTo({ top: restOf(panel), behavior: 'instant' });

            if (!smooth) {
                current = restOf(panel);
            }
        } else {
            panel.scrollIntoView({ behavior: smooth && !reduced.matches ? 'smooth' : 'instant' });
        }
    }

    document.addEventListener('click', (event) => {
        const link = event.target.closest('a[href^="#"]');
        const panel = link && document.querySelector(link.getAttribute('href'));

        if (panel && track.contains(panel)) {
            event.preventDefault();
            history.replaceState(null, '', link.getAttribute('href'));
            go(panel, true);
        }
    });

    // The browser scrolls the clipped viewport itself for an anchor in the address or a focused
    // link off screen. Only the track moves, so the viewport stays at zero.
    viewport.addEventListener('scroll', () => {
        viewport.scrollLeft = 0;
        viewport.scrollTop = 0;
    });

    viewport.addEventListener('focusin', (event) => {
        if (!wide.matches) {
            return;
        }

        // From the panel's place on the track: by now the browser has scrolled the viewport to the focused element.
        const panel = event.target.closest('section');

        if (Math.abs(restOf(panel) - current) > innerWidth * 0.25) {
            go(panel, true);
        }
    });

    addEventListener('hashchange', () => {
        const panel = location.hash && document.querySelector(location.hash);

        if (panel && track.contains(panel)) {
            go(panel, true);
        }
    });

    // A sideways swipe or a left and right arrow move the timeline too, instead of the browser's back gesture.
    addEventListener('wheel', (event) => {
        if (wide.matches && !document.querySelector('dialog:modal') && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
            event.preventDefault();
            scrollBy({ top: event.deltaX * (event.deltaMode === 1 ? 16 : 1), behavior: 'instant' });
        }
    }, { passive: false });

    addEventListener('keydown', (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

        if (wide.matches && step && !document.querySelector('dialog:modal') && !event.target.closest('input, textarea, [contenteditable]')) {
            event.preventDefault();
            scrollBy({ top: step * innerWidth * 0.25, behavior: 'instant' });
        }
    });

    addEventListener('resize', measure);
    wide.addEventListener('change', measure);
    document.fonts.ready.then(measure);

    measure();

    if (location.hash && document.querySelector(location.hash)) {
        go(document.querySelector(location.hash), false);
    }

    requestAnimationFrame(frame);
}
