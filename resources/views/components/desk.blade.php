<canvas class="pointer-events-none fixed inset-0 -z-[5] size-full opacity-80 mix-blend-soft-light blur-[2px]" aria-hidden="true" data-markdown-skip data-ripple></canvas>

{{ $slot }}

<div data-scroller data-desk-title="{{ config('seo.home_title') }}" @if ($window) data-markdown-skip @endif>
    <div class="lg:sticky lg:top-0 lg:h-dvh lg:overflow-hidden" data-viewport>
        <main class="flex flex-col gap-48 lg:h-full lg:w-max lg:flex-row lg:gap-64" data-track>
            <section id="intro" class="flex flex-col px-6 pt-20 sm:px-10 lg:h-full lg:justify-center lg:py-[6dvh] lg:pr-7 lg:pl-[8vw]">
                {{-- The greeting is a terminal: it types itself, then takes the same commands as a page window's prompt. Its lines grow upward, so nothing below moves. --}}
                <div class="desk-shell w-fit font-mono text-sm" data-drag>
                    <div class="desk-shell-lines" data-shell>
                        <p data-type>Hello world.</p>
                        <div data-history aria-live="polite" data-markdown-skip></div>
                        <form data-markdown-skip>
                            <label class="contents">
                                <x-prompt />
                                <span class="sr-only">Type a command, for example help</span>
                                <span class="caret" aria-hidden="true"></span>
                                <input type="text" class="shell-input" placeholder="hollsy dance" data-suggest="hollsy dance" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">
                            </label>
                        </form>
                    </div>
                </div>

                <{{ $window ? 'p' : 'h1' }} class="relative z-20 mt-5 -mb-[0.18em] font-serif text-5xl leading-[0.95] tracking-[-0.015em] sm:text-6xl lg:text-[min(4.5rem,8dvh)]" data-cast="text" data-drag data-perch>Holly<br>Thackwray</{{ $window ? 'p' : 'h1' }}>

                <div class="w-full max-w-[22rem] lg:w-fit lg:max-w-none">
                    <div class="relative max-sm:mr-6">
                        <figure data-markdown-skip class="relative z-10 aspect-square overflow-hidden rounded-md lg:h-[38dvh]" data-cast="box" data-drag>
                            <img src="{{ asset('images/holly-hat.jpg') }}" alt="Holly in a straw hat on a rocky shore, sunlight through the weave on her face" class="size-full scale-120 object-cover object-[50%_30%]" data-float="0.015">
                        </figure>

                        <button type="button" class="readme-tab" data-window="about" @unless ($window) data-open-on-load @endunless data-markdown-skip>
                            <span class="size-1.5 rounded-full bg-[#28c840]" aria-hidden="true"></span>
                            README.md
                        </button>
                    </div>

                    <p class="mt-6 text-right font-serif text-xl text-navy" data-float="0.06"><span class="inline-block" data-drag>Founder, builder, kiwi.</span></p>
                </div>
            </section>

            <section id="steddle" class="flex flex-col px-6 sm:px-10 lg:h-full lg:justify-center lg:px-0">
                <div class="flex flex-wrap items-end gap-x-10 gap-y-8" data-markdown-skip>
                    <figure class="aspect-[720/479] w-full overflow-hidden rounded-md lg:h-[28dvh] lg:w-auto" data-cast="box" data-drag data-float="-0.03">
                        <img src="{{ asset('images/holly-young.jpg') }}" alt="Holly as a child" class="size-full object-cover">
                    </figure>

                    <x-steward class="w-16" data-drag data-float="-0.05" />
                </div>

                <div data-drag class="max-w-[30rem]" data-float="-0.03">
                    <h2 class="mt-12 font-serif text-2xl leading-snug text-balance text-navy lg:mt-[7dvh] lg:text-[1.75rem]" data-perch>Justice shouldn't be a luxury product. I'm building Steddle to change that.</h2>

                    <div class="mt-7 space-y-5 text-pretty text-navy lg:text-[0.9375rem] lg:leading-relaxed">
                        <p>When a company wrongs thousands of people, most of them absorb the loss, because suing costs more than they lost.</p>
                        <p>I'm co-founder and CEO of <a class="link" href="https://steddle.com">Steddle</a>, the infrastructure that finds those cases early and builds the evidence the investors who pay for lawsuits need to back them.</p>
                    </div>
                </div>
            </section>

            <section id="projects" class="flex flex-col px-6 sm:px-10 lg:h-full lg:justify-center lg:px-0">
                <figure data-markdown-skip class="aspect-[3/4] w-full max-w-[16rem] overflow-hidden rounded-md lg:h-[36dvh] lg:w-auto lg:max-w-none lg:self-start" data-cast="box" data-drag data-float="-0.02">
                    <img src="{{ asset('images/holly-fire.jpg') }}" alt="Holly in a cap that reads Nerd, building a fire on a beach below a cliff" class="size-full scale-120 object-cover" data-float="-0.015">
                </figure>

                <div data-float="-0.02">
                    <h2 class="mt-10 font-serif text-2xl text-navy lg:mt-[6dvh]" data-perch>Projects</h2>

                    <div class="mt-8 flex flex-wrap gap-x-6 gap-y-6" data-markdown-skip>
                        @foreach ($projects as $slug => $project)
                            <button type="button" class="group flex min-w-16 cursor-pointer flex-col items-center gap-1.5 py-1 text-xs text-muted transition-colors hover:text-ink" data-drag="detach" data-window="{{ $slug }}">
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

            <section id="thoughts" class="flex flex-col px-6 sm:px-10 lg:h-full lg:justify-center lg:px-0">
                <div data-drag class="max-w-[28rem]" data-float="-0.02">
                    <div class="flex items-baseline justify-between gap-6">
                        <h2 class="font-serif text-2xl text-navy" data-perch>Thoughts</h2>
                        @if ($thoughts->isNotEmpty())
                            <a href="{{ route('thoughts.index') }}" class="link relative text-sm text-muted before:absolute before:-inset-x-2 before:-inset-y-3.5">All thoughts</a>
                        @endif
                    </div>

                    <div class="mt-7 [&_li:last-child_a]:pb-0">
                        @if ($thoughts->isNotEmpty())
                            <x-thought-list :thoughts="$thoughts" />
                        @else
                            <p class="text-muted">Nothing published yet.</p>
                        @endif
                    </div>
                </div>
            </section>

            <section id="contact" class="flex flex-col gap-12 px-6 pb-20 sm:px-10 lg:h-full lg:flex-row lg:items-center lg:gap-20 lg:pr-[8vw] lg:pl-0">
                <figure data-markdown-skip class="aspect-[3/4] w-full max-w-[18rem] shrink-0 overflow-hidden rounded-md lg:h-[46dvh] lg:w-auto lg:max-w-none" data-cast="box" data-drag data-float="0.04">
                    <img src="{{ asset('images/holly-amsterdam.jpg') }}" alt="Holly on a canal bridge in Amsterdam in autumn" class="size-full scale-120 object-cover" data-float="-0.015">
                </figure>

                <div data-drag class="max-w-[24rem]" data-float="-0.02">
                    <h2 class="font-serif text-2xl text-navy" data-perch>Contact</h2>

                    <p class="mt-7 text-pretty text-navy lg:text-[0.9375rem] lg:leading-relaxed">
                        For interviews and comment, email <a class="link" href="mailto:holly@steddle.com">holly@steddle.com</a>. I'm based in New Zealand and the Netherlands, mostly on CET.
                    </p>

                    <p class="mt-5 text-pretty text-muted lg:text-sm lg:leading-relaxed">I don't comment on how any case will turn out, what a case or a claim is worth, Steddle's fees, or live cases beyond what's on the public record.</p>

                    {{-- The guestbook: a line goes to Holly by email, and only the ones she approves show here. Behind config('features.guestbook'). --}}
                    @if (config('features.guestbook'))
                    <div class="mt-10">
                        <h3 class="font-serif text-lg text-navy">Guestbook</h3>

                        @if ($guestbook)
                            <ul class="mt-3 space-y-1.5 text-sm text-pretty">
                                @foreach (array_slice($guestbook, 0, 3) as $entry)
                                    <li data-guest-line="{{ $entry['line'] }}" data-guest-name="{{ $entry['name'] }}">'{{ $entry['line'] }}' <span class="text-muted">{{ $entry['name'] }}</span></li>
                                @endforeach
                            </ul>
                        @else
                            <p class="mt-3 text-sm text-muted">Nobody's signed it yet. Go on.</p>
                        @endif

                        <form method="post" action="{{ route('guestbook.sign') }}" class="guestbook mt-4" data-markdown-skip data-guestbook>
                            @csrf
                            <label class="absolute -left-[999rem]" aria-hidden="true">Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label>
                            <label class="sr-only" for="guestbook-line">Your line</label>
                            <input id="guestbook-line" name="line" maxlength="140" required placeholder="Leave a line" autocomplete="off">
                            <div class="flex gap-2">
                                <label class="sr-only" for="guestbook-name">Your name, if you like</label>
                                <input id="guestbook-name" name="name" maxlength="40" placeholder="Your name (optional)" autocomplete="name" class="min-w-0 flex-1">
                                <button type="submit">Sign</button>
                            </div>
                            <p class="text-xs text-muted" aria-live="polite" data-guestbook-note>{{ session('signed') ? "Thanks. It's with me now." : 'I read every line before it goes up.' }}</p>
                        </form>
                    </div>
                    @endif

                    <nav class="mt-10 flex flex-wrap gap-x-6 gap-y-4 text-sm text-muted" data-markdown-skip>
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
{{-- The README: a short bio from the tab on the photo, grown in place into the About page at /about. --}}
<x-window
    id="window-about"
    path="~/about"
    class="window-pop group"
    :open="$window === 'about'"
    :close="$window === 'about' ? route('home') : null"
    aria-labelledby="window-about-title"
    data-page-title="About | {{ config('seo.name') }}"
    :data-grown="$window === 'about'"
    :data-page-window="$window === 'about'"
    :data-markdown-skip="in_array($window, ['thought', 'thoughts'], true)"
>
    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div class="px-6 pt-5 pb-7 group-data-grown:pt-8 group-data-grown:pb-14 sm:group-data-grown:px-12" data-terminal>
            <p class="font-mono text-xs text-muted group-data-grown:hidden" data-markdown-skip>README.md</p>
            <p class="prompt hidden group-data-grown:block" data-markdown-skip><x-prompt /><span data-command>cat README.md</span></p>
            <h2 id="window-about-title" class="mt-3 group-data-grown:mt-6 font-serif text-2xl text-navy outline-none group-data-grown:text-4xl group-data-grown:leading-[1.05] group-data-grown:tracking-[-0.01em]" tabindex="-1" autofocus>About me</h2>

            <div class="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-pretty text-navy group-data-grown:hidden" @if ($window === 'about') data-markdown-skip @endif>
                <p>I'm co-founder and CEO of <a class="link" href="https://steddle.com">Steddle</a>. It brings down the cost of justice for mass harm by doing the slow, expensive work before a case reaches court.</p>
                <p>I've been making games since I was 15. One, Bug-Scape!, hit the top 20 of its App Store category in 2020, then dropped off as fast. These days I build little tools for everyday life. In Glance I jot down whatever's on my mind, and AI turns it into tasks, drafts my email replies and follow-ups, preps me for meetings and teaches me a Dutch word a day.</p>
                <p>I'm finishing a Law and Finance conjoint degree at the University of Auckland. Steddle is where the code, the law and the money meet.</p>
                <p data-markdown-skip><a class="link text-sm text-muted" href="{{ route('about') }}" data-grow>More about me</a></p>
            </div>

            <div class="hidden text-navy group-data-grown:block" @unless ($window === 'about') data-markdown-skip @endunless>
                <div data-output>
                    <p class="mt-6 text-lg text-muted text-pretty">I'm co-founder and CEO of <a class="link text-ink" href="https://steddle.com">Steddle</a>, a Dutch company building the infrastructure for collective redress.</p>

                    <div class="prose mt-8 border-t border-rule pt-8">
                        <p>Steddle works on the part of a class action that happens before any court sees it: finding harm that hits many people the same way, and proving it to the standard the investors who pay for lawsuits need. Its cases are European and Australasian.</p>

                        <p>I built Righted in September 2025 to make class actions cheaper and justice easier to reach. Market research led me to Mischa Sigtermans, who had hit the same problem from another angle. We merged our work into Steddle, where Mischa is CPO.</p>

                        <blockquote>
                            <p>Redress is a finding and proving problem before it's a legal one.</p>
                        </blockquote>

                        <p>I also lead <a href="https://vcrs.org">VCRS</a>, the Verified Claimant Register Standard, an open standard for proving who stands behind a claim.</p>

                        <h2>Before Steddle</h2>

                        <p>I started building websites for clients at 15 and taught myself to code. In 2020 I shipped Bug-Scape!, a lockdown game that reached the top 20 of its App Store category within weeks. In 2021 I started Gympact, a fitness app that connects you to your gym, your trainers and your friends, then spent nine months perfecting it when I should have been putting it in front of people.</p>

                        <p>I'm finishing a Law and Finance conjoint degree at the University of Auckland and moving to the Netherlands to run Steddle full-time.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</x-window>

{{-- A macOS menu bar: the h, a Subscribe menu, and the time where Holly is (resources/js/menubar.js keeps it current and places the menu). --}}
@php($location = config('seo.location'))
<header class="menubar fixed inset-x-0 top-0 z-30 hidden lg:flex" data-markdown-skip data-menubar>
    <a href="#intro" class="menubar-item" aria-label="Holly Thackwray, back to the start"><svg viewBox="0 0 32 32" class="size-4" aria-hidden="true"><path fill="currentColor" transform="matrix(0.02021 0 0 -0.02021 2.916 31)" d="M449 1429V144Q449 115 457 102Q466 89 483 83L524 73Q553 61 553 38Q553 0 504 0H122Q98 0 87 10Q75 19 75 36Q75 49 83 58Q91 67 109 73L151 83Q169 89 178 102Q186 115 186 143V1274Q186 1296 179 1306Q172 1316 156 1319L99 1322Q82 1325 75 1333Q68 1341 68 1353Q68 1368 77 1377Q86 1385 109 1394L302 1461Q335 1473 356 1479Q376 1484 393 1484Q421 1484 435 1469Q449 1454 449 1429ZM420 682 380 723 419 758Q540 867 627 913Q714 960 792 960Q912 960 977 881Q1043 801 1058 666L1117 147Q1120 117 1128 103Q1136 88 1155 83L1193 73Q1210 67 1218 58Q1226 49 1226 36Q1226 19 1215 10Q1204 0 1179 0H793Q744 0 744 38Q744 61 773 73L815 83Q835 89 845 103Q855 118 851 147L796 629Q786 718 751 762Q716 807 649 807Q606 807 559 784Q512 761 460 716Z"/></svg></a>
    <span class="menubar-item font-semibold">Holly Thackwray</span>
    <button type="button" class="menubar-item" popovertarget="menu-subscribe" data-menu>Subscribe</button>

    <div id="menu-subscribe" class="menu" popover>
        <button type="button" class="menu-row" data-copy="{{ url('/feed') }}">Copy feed link</button>
        {{-- Not a link to /feed itself: Chrome no longer styles a feed, so a browser shows raw XML there. --}}
        <a class="menu-row" href="https://feedly.com/i/subscription/feed/{{ rawurlencode(url('/feed')) }}" target="_blank">Add to Feedly</a>
        <p class="menu-note">New thoughts as they go up. Paste the link into any feed reader.</p>
        <hr>
        @foreach (config('socials') as $social)
            <a class="menu-row" href="{{ $social['url'] }}" target="_blank" rel="me">Follow on {{ $social['name'] }}</a>
        @endforeach
    </div>

    <span class="menubar-item ml-auto text-muted" data-status></span>
    <x-menubar-apps />
    <time class="menubar-item tabular-nums" data-clock data-zone="{{ $location['timezone'] }}">{{ now($location['timezone'])->format('D j M H:i') }}</time>
</header>

{{-- The timeline is a Dock: an app per panel, magnified under the pointer (resources/js/dock.js). --}}
<nav class="dock fixed bottom-3 left-1/2 z-30 hidden -translate-x-1/2 lg:flex" aria-label="Timeline" data-markdown-skip data-timeline data-dock>
    <span class="dock-bar" aria-hidden="true" data-dock-bar></span>

    @foreach (['intro' => 'Hello', 'steddle' => 'Steddle', 'projects' => 'Projects', 'thoughts' => 'Thoughts', 'contact' => 'Contact'] as $id => $label)
        <a href="#{{ $id }}" class="dock-item" aria-label="{{ $label }}" data-tick>
            <span class="dock-label" aria-hidden="true">{{ $label }}</span>
            <span class="dock-icon">
                @switch($id)
                    @case('intro')
                        <img src="{{ asset('images/holly-hat.jpg') }}" alt="" class="size-full rounded-[22%] object-cover object-[50%_30%]">
                        @break
                    @case('steddle')
                        <svg viewBox="0 0 32 32" class="size-full rounded-[22%] bg-[#0b231c]">
                            <g transform="translate(4 5) scale(0.75)">
                                <path fill="#f1f2ea" d="M6.8 14.5h18.4L28 27H4Z" />
                                <path fill="#0b231c" d="M11.4 21V17.5a1.4 1.4 0 0 1 2.8 0V21ZM17.8 21V17.5a1.4 1.4 0 0 1 2.8 0V21Z" />
                                <path fill="#f1f2ea" d="M1 12.6C1 8.1 7.4 5 16 5s15 3.1 15 7.6Z" />
                            </g>
                        </svg>
                        @break
                    @case('projects')
                        <x-folder class="mx-auto mt-[18%] !w-[88%]" />
                        @break
                    @case('thoughts')
                        <svg viewBox="0 0 32 32" class="size-full">
                            <rect width="32" height="32" rx="7" fill="#fffdf6" />
                            <path d="M7 0h18a7 7 0 0 1 7 7v2H0V7a7 7 0 0 1 7-7Z" fill="#f5c542" />
                            <path d="M5 15h22M5 20h22M5 25h15" stroke="#d9d3c4" stroke-width="1.2" />
                        </svg>
                        @break
                    @case('contact')
                        <svg viewBox="0 0 32 32" class="size-full">
                            <defs>
                                <linearGradient id="dock-mail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#62c0fa" /><stop offset="1" stop-color="#1a72e0" /></linearGradient>
                                <linearGradient id="dock-mail-paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" /><stop offset="1" stop-color="#eef3f8" /></linearGradient>
                            </defs>
                            <rect width="32" height="32" rx="7" fill="url(#dock-mail)" />
                            <rect x="5" y="9.6" width="22" height="14.6" rx="1.6" fill="#0b3d8a" opacity=".22" />
                            <rect x="5" y="8.6" width="22" height="14.6" rx="1.6" fill="url(#dock-mail-paper)" />
                            <path d="M6 22.4 13.3 16.2M26 22.4 18.7 16.2" stroke="#d5dfea" stroke-width=".7" stroke-linecap="round" />
                            <path d="M5.7 9.4 16 16.8l10.3-7.4" fill="none" stroke="#b7c6d8" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                        @break
                @endswitch
            </span>
        </a>
    @endforeach
</nav>

<x-hollsy />
