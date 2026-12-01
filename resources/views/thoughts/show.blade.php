<x-layout horizontal>
    <x-desk window="thought">
        <x-window
            id="window-thought-{{ $thought->slug }}"
            path="~/thoughts/{{ $thought->slug }}.md"
            class="window-page"
            open
            :close="route('home')"
            aria-labelledby="thought-{{ $thought->slug }}-title"
            shell
            data-page-window
        >
            <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-progress>
                <div class="px-6 pt-6 pb-14 sm:px-12 sm:pt-8" data-terminal>
                    <p class="prompt mb-8" data-markdown-skip><x-prompt /><span data-command>cat thoughts/{{ $thought->slug }}.md</span></p>

                    <div data-output>
                        @include('thoughts.article', ['titleId' => "thought-{$thought->slug}-title"])

                        @if ($moreThoughts->isNotEmpty())
                            <section class="mt-16 rounded-xl bg-band p-6 sm:p-8" data-markdown-skip>
                                <h2 class="font-serif text-xl text-navy">Keep reading</h2>

                                <div class="mt-2 [&_li:last-child_a]:pb-0">
                                    <x-thought-list :thoughts="$moreThoughts" />
                                </div>
                            </section>
                        @endif
                    </div>
                </div>
            </div>
        </x-window>
    </x-desk>
</x-layout>
