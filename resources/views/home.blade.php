<x-layout horizontal>
    <canvas class="pointer-events-none fixed inset-0 -z-[5] size-full opacity-80 mix-blend-soft-light blur-[2px]" aria-hidden="true" data-markdown-skip data-ripple></canvas>

    <div data-scroller>
        <div class="lg:sticky lg:top-0 lg:h-dvh lg:overflow-hidden" data-viewport>
            <main class="flex flex-col lg:h-full lg:w-max lg:flex-row" data-track>
                <section id="intro" class="flex flex-col px-6 pt-20 pb-24 sm:px-10 lg:h-full lg:w-[max(40rem,44vw)] lg:justify-center lg:py-[6dvh] lg:pr-24 lg:pl-[8vw]">
                    <p class="w-fit font-mono text-sm" data-drag data-type>Hello world.</p>

                    <h1 class="relative z-10 mt-7 -mb-[0.18em] font-serif text-5xl leading-[0.95] tracking-[-0.015em] sm:text-6xl lg:text-[min(4.5rem,8dvh)]" data-cast="text" data-drag>Holly<br>Thackwray</h1>

                    <div class="w-full max-w-[22rem] lg:w-fit lg:max-w-none">
                        <figure data-markdown-skip class="aspect-square overflow-hidden rounded-md lg:h-[38dvh]" data-cast="box" data-drag>
                            <img src="{{ asset('images/holly-hat.jpg') }}" alt="Holly in a straw hat on a rocky shore, sunlight through the weave on her face" class="size-full scale-120 object-cover object-[50%_30%]" data-float="0.015">
                        </figure>

                        <p class="mt-6 text-right font-serif text-xl text-navy" data-float="0.06"><span class="inline-block" data-drag>Founder, builder.</span></p>
                    </div>

                    <nav class="mt-14 flex justify-between gap-2 sm:justify-start sm:gap-8 lg:mt-[7dvh]" aria-label="Sections" data-markdown-skip>
                        @foreach (['About' => route('about'), 'Steddle' => '#steddle', 'Projects' => '#projects', 'Thoughts' => '#thoughts', 'Contact' => '#contact'] as $label => $href)
                            <a href="{{ $href }}" data-drag class="group flex min-w-12 flex-col items-center gap-1.5 py-1 text-xs text-muted transition-colors hover:text-ink">
                                <x-folder />
                                {{ $label }}
                            </a>
                        @endforeach
                    </nav>
                </section>

                <section id="steddle" class="flex flex-col px-6 py-24 sm:px-10 lg:h-full lg:w-[42rem] lg:justify-center lg:px-24">
                    <figure data-markdown-skip class="aspect-[720/479] overflow-hidden rounded-md lg:h-[28dvh] lg:self-start" data-cast="box" data-drag data-float="-0.03">
                        <img src="{{ asset('images/holly-young.jpg') }}" alt="Holly as a child" class="size-full object-cover">
                    </figure>

                    <div data-drag class="max-w-[30rem]" data-float="-0.03">
                        <h2 class="mt-12 font-serif text-2xl leading-snug text-balance text-navy lg:mt-[7dvh] lg:text-[1.75rem]">Justice shouldn't be a luxury product. I'm building Steddle to change that.</h2>

                        <div class="mt-7 space-y-5 text-pretty text-navy lg:text-[0.9375rem] lg:leading-relaxed">
                            <p>When a company wrongs thousands of people, most of them absorb the loss, because suing costs more than they lost.</p>
                            <p>I'm co-founder and CEO of <a class="link" href="https://steddle.com">Steddle</a>, the infrastructure that finds those cases early and builds the evidence the investors who pay for lawsuits need to back them.</p>
                        </div>
                    </div>
                </section>

                <section id="talks" class="flex flex-col px-6 py-24 sm:px-10 lg:h-full lg:w-[40rem] lg:justify-center lg:px-24">
                    <div data-drag class="max-w-[28rem]" data-float="-0.03">
                        <h2 class="font-serif text-2xl text-navy">What I talk about</h2>

                        <div class="mt-9 divide-y divide-rule">
                            @foreach ([
                                'Collective redress as infrastructure' => 'Why redress needs a register of record, and what the industry builds next.',
                                'How a class action gets found' => 'The years before anyone files: how scattered harm becomes evidence a funder can act on, and how a funder decides yes or no.',
                                'Verified claimant registers and VCRS' => 'What it takes to prove who stands behind a claim, and why that standard is open.',
                                'Access to justice, with receipts' => 'The valid harm that never becomes a case, and who loses by it.',
                                'Building a Dutch company from New Zealand' => 'Running a company with cases across Europe and Australasia, while finishing a degree.',
                            ] as $topic => $detail)
                                <div class="py-5 first:pt-0 last:pb-0">
                                    <h3 class="font-medium text-navy lg:text-[0.9375rem]">{{ $topic }}</h3>
                                    <p class="mt-1.5 text-pretty text-muted lg:text-sm lg:leading-relaxed">{{ $detail }}</p>
                                </div>
                            @endforeach
                        </div>
                    </div>
                </section>

                <section id="projects" class="flex flex-col px-6 py-24 sm:px-10 lg:h-full lg:w-[40rem] lg:justify-center lg:px-24">
                    <figure data-markdown-skip class="aspect-[3/4] w-full max-w-[16rem] overflow-hidden rounded-md lg:h-[36dvh] lg:w-auto lg:max-w-none lg:self-start" data-cast="box" data-drag data-float="-0.02">
                        <img src="{{ asset('images/holly-fire.jpg') }}" alt="Holly in a cap that reads Nerd, building a fire on a beach below a cliff" class="size-full scale-120 object-cover" data-float="-0.015">
                    </figure>

                    <div data-float="-0.02">
                        <h2 class="mt-10 font-serif text-2xl text-navy lg:mt-[6dvh]">Projects</h2>

                        <div class="mt-8 flex flex-wrap gap-x-6 gap-y-6" data-markdown-skip>
                            @foreach ($projects as $slug => $project)
                                <button type="button" class="group flex min-w-16 cursor-pointer flex-col items-center gap-1.5 py-1 text-xs text-muted transition-colors hover:text-ink" data-drag data-window="{{ $slug }}">
                                    <x-folder />
                                    {{ $project['name'] }}
                                </button>
                            @endforeach
                        </div>
                    </div>

                    @foreach ($projects as $slug => $project)
                        <dialog id="window-{{ $slug }}" class="window" aria-labelledby="window-{{ $slug }}-title">
                            <div class="flex items-center gap-2 border-b border-rule px-4 py-3" data-markdown-skip>
                                <button type="button" class="relative size-3 rounded-full bg-[#ff5f57] before:absolute before:-inset-4" aria-label="Close" data-close></button>
                                <span class="size-3 rounded-full bg-[#febc2e]"></span>
                                <span class="size-3 rounded-full bg-[#28c840]"></span>
                                <span class="ml-3 truncate font-mono text-xs text-muted">~/projects/{{ $slug }}</span>
                            </div>

                            <div class="px-6 pt-5 pb-7">
                                <p class="font-mono text-xs text-muted" data-markdown-skip>README.md</p>
                                <h3 id="window-{{ $slug }}-title" class="mt-3 font-serif text-2xl text-navy outline-none" tabindex="-1" autofocus>{{ $project['name'] }}@isset($project['year'])<span class="ml-2 font-sans text-sm text-muted tabular-nums">{{ $project['year'] }}</span>@endisset</h3>
                                <div class="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-pretty text-navy">
                                    @foreach ($project['about'] as $paragraph)
                                        <p>{{ $paragraph }}</p>
                                    @endforeach
                                </div>
                            </div>
                        </dialog>
                    @endforeach
                </section>

                <section id="thoughts" class="flex flex-col px-6 py-24 sm:px-10 lg:h-full lg:w-[40rem] lg:justify-center lg:px-24">
                    <div data-drag class="max-w-[28rem]" data-float="-0.02">
                        <div class="flex items-baseline justify-between gap-6">
                            <h2 class="font-serif text-2xl text-navy">Thoughts</h2>
                            @if ($thoughts->isNotEmpty())
                                <a href="{{ route('thoughts.index') }}" class="link relative text-sm text-muted before:absolute before:-inset-x-2 before:-inset-y-3.5">All thoughts</a>
                            @endif
                        </div>

                        <div class="mt-7">
                            @if ($thoughts->isNotEmpty())
                                <x-thought-list :thoughts="$thoughts" />
                            @else
                                <p class="text-muted">Nothing published yet.</p>
                            @endif
                        </div>
                    </div>
                </section>

                <section id="contact" class="flex flex-col gap-12 px-6 pt-24 pb-20 sm:px-10 lg:h-full lg:w-[58rem] lg:flex-row lg:items-center lg:gap-20 lg:pr-[8vw] lg:pl-24">
                    <figure data-markdown-skip class="aspect-[3/4] w-full max-w-[18rem] shrink-0 overflow-hidden rounded-md lg:h-[46dvh] lg:w-auto lg:max-w-none" data-cast="box" data-drag data-float="0.04">
                        <img src="{{ asset('images/holly-amsterdam.jpg') }}" alt="Holly on a canal bridge in Amsterdam in autumn" class="size-full scale-120 object-cover" data-float="-0.015">
                    </figure>

                    <div data-drag class="max-w-[24rem]" data-float="-0.02">
                        <h2 class="font-serif text-2xl text-navy">Contact</h2>

                        <p class="mt-7 text-pretty text-navy lg:text-[0.9375rem] lg:leading-relaxed">
                            For interviews and comment, email <a class="link" href="mailto:holly@steddle.com">holly@steddle.com</a>. I'm based in New Zealand and the Netherlands, mostly on CET.
                        </p>

                        <p class="mt-5 text-pretty text-muted lg:text-sm lg:leading-relaxed">I don't comment on how any case will turn out, what a case or a claim is worth, Steddle's fees, or live cases beyond what's on the public record.</p>

                        <nav class="mt-12 flex flex-wrap gap-x-6 gap-y-4 text-sm text-muted" data-markdown-skip>
                            @foreach (config('socials') as $social)
                                <a class="relative transition-colors before:absolute before:-inset-x-2 before:-inset-y-3.5 hover:text-ink" href="{{ $social['url'] }}" rel="me">{{ $social['name'] }}</a>
                            @endforeach
                            <a class="relative transition-colors before:absolute before:-inset-x-2 before:-inset-y-3.5 hover:text-ink" href="{{ url('/feed') }}">RSS</a>
                            <span>&copy; {{ now()->year }} Holly Thackwray</span>
                        </nav>
                    </div>
                </section>
            </main>
        </div>
    </div>
    <nav class="fixed inset-x-[8vw] bottom-8 z-30 hidden lg:block" aria-label="Timeline" data-markdown-skip data-timeline>
        <div class="relative h-px bg-rule">
            <div class="absolute inset-0 origin-left bg-navy" style="transform: scaleX(0)" data-timeline-fill></div>

            @foreach (['intro' => 'Hello', 'steddle' => 'Steddle', 'talks' => 'Talks', 'projects' => 'Projects', 'thoughts' => 'Thoughts', 'contact' => 'Contact'] as $id => $label)
                <a href="#{{ $id }}" class="group absolute top-0 -translate-x-1/2 before:absolute before:-inset-x-5 before:-top-8 before:-bottom-4" data-tick>
                    <span class="block size-[7px] -translate-y-1/2 rounded-full border border-rule bg-paper transition-colors duration-200 group-hover:border-navy group-data-active:border-navy group-data-active:bg-navy"></span>
                    <span class="absolute bottom-3 left-1/2 -translate-x-1/2 text-[0.6875rem] tracking-wide whitespace-nowrap text-muted transition-colors duration-200 group-hover:text-ink group-data-active:text-ink">{{ $label }}</span>
                </a>
            @endforeach
        </div>
    </nav>
</x-layout>
