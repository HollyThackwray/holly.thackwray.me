const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const CELL = 5;
const DAMPING = 0.965;

/**
 * A water surface over the whole page. The pointer disturbs it, and each frame the slope of
 * the surface is drawn as light and shade on a canvas blended over everything below it.
 */
export function ripple(canvas) {
    if (!canvas || reduced.matches) {
        return;
    }

    const context = canvas.getContext('2d');
    let width, height, current, previous, image;
    let running = false;
    let last = null;

    function size() {
        width = Math.ceil(innerWidth / CELL) + 2;
        height = Math.ceil(innerHeight / CELL) + 2;
        canvas.width = width;
        canvas.height = height;
        current = new Float32Array(width * height);
        previous = new Float32Array(width * height);
        image = context.createImageData(width, height);
    }

    function disturb(x, y, strength) {
        const cx = Math.round(x / CELL) + 1;
        const cy = Math.round(y / CELL) + 1;

        // A soft cosine dent, not a spike: a spike rings as a checkerboard on the grid.
        for (let dy = -3; dy <= 3; dy++) {
            for (let dx = -3; dx <= 3; dx++) {
                const px = cx + dx;
                const py = cy + dy;
                const reach = Math.hypot(dx, dy) / 3;

                if (reach < 1 && px > 0 && py > 0 && px < width - 1 && py < height - 1) {
                    previous[py * width + px] += strength * 0.5 * (1 + Math.cos(Math.PI * reach));
                }
            }
        }

        if (!running) {
            running = true;
            requestAnimationFrame(frame);
        }
    }

    function frame() {
        let energy = 0;
        const data = image.data;

        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                const i = y * width + x;
                const value = ((previous[i - 1] + previous[i + 1] + previous[i - width] + previous[i + width]) / 2 - current[i]) * DAMPING;
                current[i] = value;
                energy = Math.max(energy, Math.abs(value));
            }
        }

        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                const i = y * width + x;
                const slope = current[i - 1] - current[i + 1] + current[i - width] - current[i + width];
                const shade = Math.max(-170, Math.min(170, slope * 6));
                const p = i * 4;
                const tone = shade > 0 ? 255 : 0;

                data[p] = tone;
                data[p + 1] = tone;
                data[p + 2] = tone;
                data[p + 3] = Math.abs(shade);
            }
        }

        context.putImageData(image, 0, 0);
        [current, previous] = [previous, current];

        if (energy > 0.4) {
            requestAnimationFrame(frame);
        } else {
            running = false;
            context.clearRect(0, 0, width, height);
        }
    }

    addEventListener('pointermove', (event) => {
        const point = { x: event.clientX, y: event.clientY };

        if (last) {
            const distance = Math.hypot(point.x - last.x, point.y - last.y);
            const steps = Math.min(Math.ceil(distance / (CELL * 2)), 12);
            const strength = Math.min(distance * 0.48, 30);

            for (let step = 1; step <= steps; step++) {
                disturb(last.x + ((point.x - last.x) * step) / steps, last.y + ((point.y - last.y) * step) / steps, strength / steps);
            }
        }

        last = point;
    });

    addEventListener('pointerdown', (event) => disturb(event.clientX, event.clientY, 70));
    // Anything else on the desk can disturb the water too, such as Hollsy splashing in.
    addEventListener('ripple', (event) => disturb(event.detail.x, event.detail.y, event.detail.strength));
    addEventListener('resize', size);

    size();
}
