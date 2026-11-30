/** Signs the guestbook without leaving the desk; without the script the form posts and comes back to #contact. */
export function guestbook(form) {
    if (!form) {
        return;
    }

    const note = form.querySelector('[data-guestbook-note]');
    const button = form.querySelector('button');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        button.disabled = true;

        const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } }).catch(() => null);

        button.disabled = false;

        if (response?.ok) {
            form.reset();
            note.textContent = "Thanks. It's with me now.";
            dispatchEvent(new CustomEvent('guestbook'));
        } else if (response?.status === 429) {
            note.textContent = "That's a lot of lines. Try again in a few minutes.";
        } else if (response?.status === 422) {
            note.textContent = Object.values((await response.json()).errors ?? {})[0]?.[0] ?? 'That line didn\'t go through.';
        } else {
            note.textContent = "That didn't go through. Email me instead.";
        }
    });
}
