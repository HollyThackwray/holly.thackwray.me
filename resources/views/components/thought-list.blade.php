@props(['thoughts', 'route' => 'thoughts.show'])

<ul class="divide-y divide-rule">
    @foreach ($thoughts as $thought)
        <li>
            <a href="{{ route($route, $thought->slug) }}" class="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-x-8">
                <span class="font-serif text-2xl leading-tight text-balance group-hover:text-accent">{{ $thought->title }}</span>
                @if ($thought->publishedAt)
                    <time class="text-sm text-muted tabular-nums sm:pt-1.5" datetime="{{ $thought->publishedAt->toDateString() }}">
                        {{ $thought->isScheduled() ? 'Scheduled ' : '' }}{{ $thought->publishedAt->format('j M Y') }}
                    </time>
                @endif
                @if ($thought->description)
                    <span class="text-muted text-pretty sm:col-span-2">{{ $thought->description }}</span>
                @endif
            </a>
        </li>
    @endforeach
</ul>
