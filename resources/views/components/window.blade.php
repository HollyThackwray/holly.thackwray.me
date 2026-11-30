@props(['id', 'path', 'open' => false, 'close' => null, 'shell' => false])

{{--
    A macOS window. Rendered open, it's the page itself and reads without JavaScript: the close
    dot is then a link home, which the script turns back into a close.
--}}
<dialog id="{{ $id }}" {{ $attributes->class('window') }} @if ($open) open @endif>
    <div class="flex shrink-0 items-center gap-2 border-b border-rule px-4 py-3" data-markdown-skip>
        @if ($close)
            <a href="{{ $close }}" class="relative size-3 rounded-full bg-[#ff5f57] before:absolute before:-inset-4" aria-label="Close" data-close></a>
        @else
            <button type="button" class="relative size-3 rounded-full bg-[#ff5f57] before:absolute before:-inset-4" aria-label="Close" data-close></button>
        @endif
        <span class="size-3 rounded-full bg-[#febc2e]"></span>
        <span class="size-3 rounded-full bg-[#28c840]"></span>
        <span class="ml-3 truncate font-mono text-xs text-muted">{{ $path }}</span>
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
