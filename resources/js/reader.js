/**
 * Easy reading: a thought shown one word at a time in the middle of its window (rapid serial visual
 * presentation). Each word sits on its focal letter, so the eye never moves; names and long words stay
 * a little longer, and commas, full stops and paragraphs pause. Space pauses, the left and right arrows
 * skip a sentence, up and down change the speed, Escape stops.
 */
const MIN = 150;
const MAX = 700;
const STEP = 25;

/** The letter the eye lands on: a little left of the middle, as in Spritz. */
const focal = (word) => (word.length < 2 ? 0 : word.length < 6 ? 1 : word.length < 10 ? 2 : word.length < 14 ? 3 : 4);

/** Every word of the article's body, with how long it holds relative to a plain word. */
function words(article) {
    const list = [];

    for (const block of article.querySelectorAll('.prose :is(p, li, h2, h3, h4, blockquote > p)')) {
        if (block.matches('li') && block.querySelector('p')) {
            continue;
        }

        const parts = block.textContent.trim().split(/\s+/).filter(Boolean);

        parts.forEach((text, i) => {
            const bare = text.replace(/[^\p{L}\p{N}]/gu, '');
            const sentenceStart = i === 0 || /[.!?:]['"’”)]*$/.test(parts[i - 1]);
            let hold = 1;

            if (bare.length > 8) {
                hold += 0.3;
            } else if (bare.length < 4) {
                hold -= 0.1;
            }

            if (!sentenceStart && /^\p{Lu}/u.test(bare)) {
                hold += 0.3;
            }

            if (/[,;:)]['"’”]*$/.test(text)) {
                hold += 0.8;
            } else if (/[.!?]['"’”)]*$/.test(text)) {
                hold += 1.5;
            }

            if (i === parts.length - 1) {
                hold += 1.5;
            }

            list.push({ text, hold, sentenceStart });
        });
    }

    return list;
}

export function reader() {
    let open = null;

    document.addEventListener('click', (event) => {
        const start = event.target.closest('[data-reader]');

        if (start) {
            event.preventDefault();
            begin(start.closest('[data-article]'));
        }
    });

    // Capturing, so the desk's own keys (Hollsy, the timeline, the window's prompt) never see them while reading.
    addEventListener('keydown', (event) => open?.key(event), true);

    function begin(article) {
        const dialog = article.closest('dialog');
        const list = words(article);

        if (!dialog || !list.length) {
            return;
        }

        let wpm = Number(localStorage.getItem('reader-wpm')) || 300;
        let index = 0;
        let timer = null;
        let playing = false;

        const bar = dialog.firstElementChild;
        const overlay = document.createElement('div');
        overlay.className = 'reader';
        overlay.style.top = `${bar.offsetHeight}px`;
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-label', 'Easy reading');
        overlay.innerHTML = `
            <p class="reader-word" aria-live="off"><span></span><b></b><span></span></p>
            <div class="reader-progress"><span></span></div>
            <div class="reader-controls">
                <button type="button" data-slower aria-label="Slower">−</button>
                <span class="tabular-nums" data-speed></span>
                <button type="button" data-faster aria-label="Faster">+</button>
                <button type="button" data-reader-play></button>
                <button type="button" data-stop>Done</button>
            </div>
            <p class="reader-hint">Space pauses, arrows skip a sentence or change the speed, Esc stops.</p>`;

        const [before, pivot, after] = overlay.querySelector('.reader-word').children;
        const progress = overlay.querySelector('.reader-progress span');
        const play = overlay.querySelector('[data-reader-play]');
        const speed = overlay.querySelector('[data-speed]');

        const show = () => {
            const { text } = list[index];
            const at = focal(text.replace(/^[^\p{L}\p{N}]+/u, '')) + (text.match(/^[^\p{L}\p{N}]+/u)?.[0].length ?? 0);
            before.textContent = text.slice(0, at);
            pivot.textContent = text[at] ?? '';
            after.textContent = text.slice(at + 1);
            progress.style.transform = `scaleX(${(index + 1) / list.length})`;
        };

        const label = () => {
            speed.textContent = `${wpm} wpm`;
            play.textContent = playing ? 'Pause' : index >= list.length - 1 ? 'Again' : 'Play';
        };

        const tick = () => {
            show();

            if (index >= list.length - 1) {
                playing = false;
                label();

                return;
            }

            timer = setTimeout(() => {
                index++;
                tick();
            }, (60000 / wpm) * list[index].hold);
        };

        const toggle = (on = !playing) => {
            clearTimeout(timer);
            playing = on;

            if (playing && index >= list.length - 1) {
                index = 0;
            }

            label();
            playing ? tick() : show();
        };

        const skip = (direction) => {
            const starts = list.flatMap((word, i) => (word.sentenceStart ? [i] : []));
            const here = starts.findLastIndex((i) => i <= index);
            // Back goes to the start of this sentence, or the one before when already at its start.
            const target = direction < 0 ? starts[index === starts[here] ? Math.max(here - 1, 0) : here] : starts[Math.min(here + 1, starts.length - 1)];

            index = target ?? index;
            toggle(playing);
        };

        const pace = (change) => {
            wpm = Math.min(MAX, Math.max(MIN, wpm + change));
            localStorage.setItem('reader-wpm', String(wpm));
            label();
        };

        const stop = () => {
            clearTimeout(timer);
            overlay.remove();
            open = null;
        };

        overlay.querySelector('[data-slower]').addEventListener('click', () => pace(-STEP));
        overlay.querySelector('[data-faster]').addEventListener('click', () => pace(STEP));
        overlay.querySelector('[data-stop]').addEventListener('click', stop);
        play.addEventListener('click', () => toggle());
        overlay.querySelector('.reader-word').addEventListener('click', () => toggle());

        open?.stop();
        open = {
            stop,
            key(event) {
                // Its window closed some other way: the reader goes with it.
                if (!dialog.open || !overlay.isConnected) {
                    return stop();
                }

                const action = {
                    ' ': () => toggle(),
                    Escape: stop,
                    ArrowLeft: () => skip(-1),
                    ArrowRight: () => skip(1),
                    ArrowUp: () => pace(STEP),
                    ArrowDown: () => pace(-STEP),
                }[event.key];

                if (action && !event.metaKey && !event.ctrlKey && !event.altKey) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    action();
                }
            },
        };

        dialog.append(overlay);
        label();
        show();
        play.focus();
        timer = setTimeout(() => toggle(true), 700);
    }
}
