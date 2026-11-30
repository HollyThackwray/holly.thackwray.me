/**
 * A [data-window] folder opens its dialog, growing out of the folder. The close dot, Escape
 * and a click outside the window close it.
 */
export function windows() {
    for (const folder of document.querySelectorAll('[data-window]')) {
        const dialog = document.getElementById(`window-${folder.dataset.window}`);

        folder.addEventListener('click', () => {
            dialog.removeAttribute('data-closing');
            dialog.showModal();

            const from = folder.getBoundingClientRect();
            const box = dialog.getBoundingClientRect();
            dialog.style.transformOrigin = `${from.left + from.width / 2 - box.left}px ${from.top + from.height / 2 - box.top}px`;
        });

        const close = () => {
            if (!dialog.open || dialog.hasAttribute('data-closing')) {
                return;
            }

            dialog.setAttribute('data-closing', '');
            setTimeout(() => dialog.close(), 150);
        };

        dialog.querySelector('[data-close]').addEventListener('click', close);
        dialog.addEventListener('cancel', (event) => {
            event.preventDefault();
            close();
        });
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) {
                close();
            }
        });
    }
}
