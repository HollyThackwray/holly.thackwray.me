<x-layout>
    <article>
        <header class="pb-10">
            <p class="text-sm text-muted">
                @if ($thought->publishedAt)
                    <time datetime="{{ $thought->publishedAt->toDateString() }}">{{ $thought->publishedAt->format('j F Y') }}</time>
                @endif
                @if ($thought->publishedAt && $thought->categories)
                    |
                @endif
                {{ implode(', ', $thought->categories) }}
            </p>

            <h1 class="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-balance sm:text-5xl">{{ $thought->title }}</h1>

            @if ($thought->description)
                <p class="mt-6 text-lg text-muted text-pretty sm:text-xl">{{ $thought->description }}</p>
            @endif
        </header>

        @if ($thought->image)
            <img src="{{ $thought->image }}" alt="" class="mb-10 w-full rounded-lg outline -outline-offset-1 outline-black/10 dark:outline-white/10" />
        @endif

        <div class="prose border-t border-rule pt-10">{!! $thought->htmlContent() !!}</div>
    </article>

    @if ($moreThoughts->isNotEmpty())
        <section class="mt-20 rounded-2xl bg-band p-6 sm:p-10" data-markdown-skip>
            <h2 class="font-serif text-2xl">Keep reading</h2>

            <div class="mt-4">
                <x-thought-list :thoughts="$moreThoughts" />
            </div>
        </section>
    @endif
</x-layout>
