<article data-article>
    <header class="pb-8">
        <p class="text-sm text-muted">
            @if ($thought->publishedAt)
                <time datetime="{{ $thought->publishedAt->toDateString() }}">{{ $thought->publishedAt->format('j F Y') }}</time>
            @endif
            @if ($thought->publishedAt && $thought->categories)
                |
            @endif
            {{ implode(', ', $thought->categories) }}
        </p>

        <h1 id="{{ $titleId }}" class="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-balance text-navy outline-none" tabindex="-1" autofocus>{{ $thought->title }}</h1>

        @if ($thought->description)
            <p class="mt-5 text-lg text-muted text-pretty">{{ $thought->description }}</p>
        @endif
    </header>

    @if ($thought->image)
        <img src="{{ $thought->image }}" alt="" class="mb-8 w-full rounded-lg outline -outline-offset-1 outline-black/10 dark:outline-white/10" />
    @endif

    <div class="prose border-t border-rule pt-8">{!! $thought->htmlContent() !!}</div>
</article>
