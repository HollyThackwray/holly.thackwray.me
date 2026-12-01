/** Once a signup has gone to Buttondown in its new tab, the form here says what happens next and empties. */
export function subscribeForms() {
    for (const form of document.querySelectorAll('[data-subscribe]')) {
        form.addEventListener('submit', () => {
            form.querySelector('[data-subscribe-note]').textContent = 'Nearly there: confirm from your inbox.';
            // After the submission has read the address.
            setTimeout(() => form.reset());
        });
    }
}
