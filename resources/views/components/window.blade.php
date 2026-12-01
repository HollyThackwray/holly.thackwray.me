@props(['id', 'path', 'open' => false, 'close' => null, 'shell' => false])

{{--
    A macOS window. Rendered open, it's the page itself and reads without JavaScript: the close
    dot is then a link home, which the script turns back into a close. The script also makes the
    yellow light minimise it into the Dock and the green one zoom it (resources/js/windows.js).
--}}
<dialog id="{{ $id }}" {{ $attributes->class('window') }} @if ($open) open @endif>
    <div class="relative flex shrink-0 items-center border-b border-rule px-4 py-3" data-markdown-skip>
        <span class="window-progress" aria-hidden="true" data-progress-bar></span>
        <div class="lights">
            @if ($close)
                <a href="{{ $close }}" class="light bg-[#ff5f57]" aria-label="Close" data-close><svg viewBox="0 0 8 8" aria-hidden="true"><path d="M2 2l4 4M6 2 2 6" /></svg></a>
            @else
                <button type="button" class="light bg-[#ff5f57]" aria-label="Close" data-close><svg viewBox="0 0 8 8" aria-hidden="true"><path d="M2 2l4 4M6 2 2 6" /></svg></button>
            @endif
            <button type="button" class="light bg-[#febc2e]" aria-label="Minimise" data-minimise>
                <svg viewBox="0 0 8 8" aria-hidden="true"><path d="M1.5 4h5" /></svg>
            </button>
            <button type="button" class="light bg-[#28c840]" aria-label="Zoom" data-zoom>
                <svg viewBox="0 0 8 8" aria-hidden="true"><path d="M4 1.5v5M1.5 4h5" /></svg>
            </button>
        </div>
        <span class="ml-5 truncate font-mono text-xs text-muted">{{ $path }}</span>
    </div>

    {{ $slot }}

    @if ($shell)
        {{-- A live prompt; without the script there's nothing to type into, so it stays hidden. --}}
        <div class="prompt hidden shrink-0 border-t border-rule px-6 py-3 sm:px-12 [.js_&]:block" data-markdown-skip data-shell>
            <div class="max-h-32 space-y-0.5 overflow-y-auto" data-history aria-live="polite"></div>
            <form class="flex items-center">
                <label class="contents">
                    <x-prompt />
                    <span class="sr-only">Type a command, for example help</span>
                    <input type="text" class="peer shell-input pl-[1ch]" placeholder="help" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go">
                </label>
            </form>
        </div>
    @endif
</dialog>
