/** A [data-copy] button copies the text of the element it names. Delegated, so it covers windows fetched later too. */
export function copy() {
    document.addEventListener('click', async (event) => {
        const button = event.target.closest('[data-copy]');

        if (!button) {
            return;
        }

        const label = button.dataset.label ??= button.textContent;

        try {
            await navigator.clipboard.writeText(document.getElementById(button.dataset.copy).textContent);
            button.textContent = 'Copied';
        } catch {
            button.textContent = 'Select and copy it instead';
        }

        setTimeout(() => (button.textContent = label), 2000);
    });
}
