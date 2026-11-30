/**
 * The menu bar: the time where Holly is, a minute at a time, with whether she's likely awake so a
 * journalist knows when to expect a reply, and its menus, which drop down under their titles.
 */
export function menubar(element) {
    if (!element) {
        return;
    }

    const clock = element.querySelector('[data-clock]');
    const status = element.querySelector('[data-status]');
    const { zone } = clock.dataset;
    const time = new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const hour = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: 'numeric', hourCycle: 'h23' });

    const tick = () => {
        const now = new Date();
        const h = Number(hour.format(now));
        clock.textContent = time.format(now).replace(/,/g, '');
        status.textContent = h >= 23 || h < 7 ? 'Probably asleep. Email anyway.' : 'Probably building Steddle.';
        setTimeout(tick, 60000 - (now % 60000));
    };

    tick();

    for (const title of element.querySelectorAll('[data-menu]')) {
        const menu = document.getElementById(title.getAttribute('popovertarget'));

        // Under its title, as a Mac menu opens, and the title stays highlighted while it's open.
        menu.addEventListener('beforetoggle', (event) => {
            const open = event.newState === 'open';
            title.toggleAttribute('data-open', open);

            if (open) {
                const rect = title.getBoundingClientRect();
                const right = menu.dataset.align === 'right';
                menu.style.left = right ? 'auto' : `${rect.left}px`;
                menu.style.right = right ? `${Math.max(innerWidth - rect.right, 8)}px` : 'auto';
                menu.style.top = `${rect.bottom + 4}px`;
            }
        });

        menu.addEventListener('click', async (event) => {
            const copy = event.target.closest('[data-copy]');
            const approve = event.target.closest('[data-approve]');

            // Cue's demo: only Holly can say yes.
            if (approve) {
                approve.textContent = 'Only Holly can';
                approve.disabled = true;
            } else if (copy) {
                await navigator.clipboard?.writeText(copy.dataset.copy).catch(() => {});
                copy.textContent = 'Copied';
                setTimeout(() => {
                    menu.hidePopover();
                    copy.textContent = 'Copy feed link';
                }, 700);
            } else if (event.target.closest('a')) {
                menu.hidePopover();
            }
        });
    }
}
