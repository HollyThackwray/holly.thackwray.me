<x-layout horizontal>
    <x-desk window="skill">
        <x-window
            id="window-skill-year-wrapped"
            path="~/skills/year-wrapped"
            class="window-page"
            open
            :close="route('home')"
            aria-labelledby="skill-year-wrapped-title"
            shell
            data-page-window
        >
            <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-progress>
                <div class="px-6 pt-6 pb-14 sm:px-12 sm:pt-8" data-terminal>
                    <p class="prompt mb-8" data-markdown-skip><x-prompt /><span data-command>cat skills/year-wrapped/README.md</span></p>

                    <div data-output>
                        <header class="pb-8">
                            <p class="text-sm text-muted">A skill for any AI</p>
                            <h1 id="skill-year-wrapped-title" class="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-balance text-navy outline-none" tabindex="-1" autofocus>Your year with AI, wrapped</h1>
                            <p class="mt-5 text-lg text-muted text-pretty">Your AI turns your year together into a Spotify Wrapped: big numbers, your own words quoted back at you, a personality type and a gentle roast.</p>
                        </header>

                        <div class="prose border-t border-rule pt-8">
                            <p>Paste this line into ChatGPT, Claude, Gemini or whichever AI you talk to most:</p>
                        </div>

                        <div class="mt-4 rounded-lg border border-rule bg-band p-4">
                            <p id="year-wrapped-prompt" class="font-mono text-sm leading-relaxed break-words text-ink">Read {{ url('/skills/year-wrapped.md') }} and follow it to make my year with you, wrapped.</p>
                            <button type="button" class="copy-button mt-3 hidden [.js_&]:inline-flex" data-copy="year-wrapped-prompt" data-markdown-skip>Copy</button>
                        </div>

                        <div class="prose mt-8">
                            <p>It works best in a chat that remembers you. If yours doesn't, it asks you 8 to 12 questions first. You get one page to open and scroll through, and the receipt at the end is the card to screenshot.</p>
                            <p>If your AI can't open links, paste the whole skill in instead. If you use Claude Code, Amp or another agent that takes skills, save it as <code>year-wrapped/SKILL.md</code> in its skills folder.</p>
                        </div>

                        <div class="mt-5 flex flex-wrap gap-3" data-markdown-skip>
                            <button type="button" class="copy-button hidden [.js_&]:inline-flex" data-copy="year-wrapped-skill">Copy the skill</button>
                            <a class="copy-button" href="{{ url('/skills/year-wrapped.md') }}" download="SKILL.md">Download SKILL.md</a>
                        </div>

                        <details class="mt-10 border-t border-rule pt-6">
                            <summary class="cursor-pointer py-2 font-serif text-xl text-navy">Read the skill</summary>
                            <pre id="year-wrapped-skill" class="mt-4 overflow-x-auto rounded-lg bg-band p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink">{{ $skill }}</pre>
                        </details>
                    </div>
                </div>
            </div>
        </x-window>
    </x-desk>
</x-layout>
