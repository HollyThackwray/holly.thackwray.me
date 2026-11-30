import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny, local } from 'laravel-vite-plugin/fonts';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
            fonts: [
                bunny('JetBrains Mono', {
                    weights: [400],
                }),
                bunny('Inter', {
                    weights: [400, 500, 600],
                }),
                // Variable, so the optical size follows the font size: display cuts for big type.
                local('Fraunces', {
                    variants: [
                        { src: 'resources/fonts/Fraunces-Variable.woff2', weight: '300 600', style: 'normal' },
                        { src: 'resources/fonts/Fraunces-Italic-Variable.woff2', weight: '300 600', style: 'italic' },
                    ],
                }),
            ],
        }),
        tailwindcss(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
