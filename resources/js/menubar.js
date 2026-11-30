/**
 * The menu bar's clock: the time where Holly is, a minute at a time, and whether she's likely
 * awake, so a journalist knows when to expect a reply.
 */
export function menubar(element) {
    const clock = element?.querySelector('[data-clock]');

    if (!clock) {
        return;
    }

    const status = element.querySelector('[data-status]');
    const { zone, place } = clock.dataset;
    const time = new Intl.DateTimeFormat('en-NZ', { timeZone: zone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const hour = new Intl.DateTimeFormat('en-NZ', { timeZone: zone, hour: 'numeric', hourCycle: 'h23' });

    const tick = () => {
        const now = new Date();
        const h = Number(hour.format(now));
        clock.textContent = `${time.format(now).replace(',', '')} ${place}`;
        status.textContent = h >= 23 || h < 7 ? 'Probably asleep. Email anyway.' : 'Probably building Steddle.';
        setTimeout(tick, 60000 - (now % 60000));
    };

    tick();
}
