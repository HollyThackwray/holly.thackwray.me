<x-layout horizontal>
    <x-desk window="thoughts">
        {{-- Laid out like Notes: every thought down the left, the open one on the right. --}}
        <x-window
            id="window-thoughts"
            path="~/thoughts"
            class="window-page window-notes"
            open
            :close="route('home')"
            aria-labelledby="window-thoughts-title"
            shell
            data-page-window
        >
            <div class="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[19rem_1fr]">
                <div class="flex min-h-0 flex-col bg-band/70 md:border-r md:border-rule" data-terminal>
                    <p class="prompt px-5 pt-5" data-markdown-skip><x-prompt /><span data-command>ls thoughts/</span></p>

                    <div class="flex min-h-0 flex-1 flex-col" data-output>
                        <div class="px-5 pt-4 pb-4">
                            <h1 id="window-thoughts-title" class="font-serif text-3xl text-navy outline-none" tabindex="-1" autofocus>Thoughts</h1>
                            <p class="mt-1.5 text-[0.8125rem] leading-snug text-muted text-pretty">{{ config('feed.feeds.main.description') }}</p>
                        </div>

                        @if ($thoughts->isNotEmpty())
                            <ul class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-4" data-notes-list>
                                @foreach ($thoughts as $item)
                                    <li class="[&+li]:before:mx-3 [&+li]:before:my-1 [&+li]:before:block [&+li]:before:border-t [&+li]:before:border-rule">
                                        <a
                                            href="{{ route('thoughts.show', $item->slug) }}"
                                            class="block rounded-lg px-3 py-3 transition-colors hover:bg-rule/50 md:aria-[current=true]:bg-rule"
                                            @if ($open && $item->slug === $open->slug) aria-current="true" @endif
                                        >
                                            <span class="block truncate text-[0.9375rem] font-semibold text-ink">{{ $item->title }}</span>
                                            <span class="mt-0.5 flex gap-2 font-mono text-[0.6875rem] text-muted">
                                                <span class="truncate">{{ $item->slug }}.md</span>
                                                @if ($item->publishedAt)
                                                    <time class="ml-auto shrink-0 tabular-nums" datetime="{{ $item->publishedAt->toDateString() }}">{{ $item->isScheduled() ? 'Scheduled ' : '' }}{{ $item->publishedAt->format('j M') }}</time>
                                                @endif
                                            </span>
                                        </a>
                                    </li>
                                @endforeach
                            </ul>
                        @else
                            <p class="px-5 text-muted">Nothing published yet.</p>
                        @endif
                    </div>
                </div>

                <div class="hidden min-h-0 overflow-y-auto overscroll-contain md:block" data-progress data-notes-pane data-terminal data-markdown-skip>
                    @if ($open)
                        <div class="mx-auto max-w-[40rem] px-12 pt-6 pb-14">
                            <p class="prompt mb-8"><x-prompt /><span data-command>cat thoughts/{{ $open->slug }}.md</span></p>

                            <div data-output>
                                @include('thoughts.article', ['thought' => $open, 'titleId' => "note-{$open->slug}-title"])
                            </div>
                        </div>
                    @endif
                </div>
            </div>
        </x-window>
    </x-desk>
</x-layout>
