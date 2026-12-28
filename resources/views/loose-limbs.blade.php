<x-layout horizontal>
    <x-desk window="loose-limbs">
        <x-window
            id="window-loose-limbs"
            path="~/loose-limbs"
            class="window-page"
            open
            :close="route('home')"
            aria-labelledby="loose-limbs-title"
            shell
            data-page-window
        >
            <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-progress>
                <div class="px-6 pt-6 pb-14 sm:px-12 sm:pt-8" data-terminal>
                    <p class="prompt mb-8" data-markdown-skip><x-prompt /><span data-command>cat loose-limbs/README.md</span></p>

                    <div data-output>
                        <header class="pb-8">
                            <p class="text-sm text-muted">An iPhone game about drawing a path</p>
                            <h1 id="loose-limbs-title" class="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-balance text-navy outline-none" tabindex="-1" autofocus>Loose Limbs: privacy and support</h1>
                        </header>

                        <div class="prose border-t border-rule pt-8 [&>h2:first-child]:mt-0">
                            <h2>Privacy</h2>
                            <p>Loose Limbs doesn't collect any data. It has no ads, accounts or tracking, and it doesn't connect to the internet.</p>
                            <p>The game saves your level, your coins, what you bought with them, whether you've used the rope, and your sound and vibration settings on your phone. We can't see them. Deleting the app deletes them from the phone.</p>

                            <h2>Support</h2>
                            <p>If something isn't working, or you have a question about privacy, write to <a href="mailto:holly@thackwray.me">holly@thackwray.me</a>. Tell us which iPhone you have and what happened.</p>

                            <p>Last updated: 28 December 2026</p>
                        </div>
                    </div>
                </div>
            </div>
        </x-window>
    </x-desk>
</x-layout>
