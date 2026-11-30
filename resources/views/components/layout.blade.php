@props(['horizontal' => false])

<!DOCTYPE html>
<html lang="en-NZ" class="antialiased">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <script>document.documentElement.classList.add('js')</script>

    <x-meta />

    @fonts
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>

<body class="min-h-dvh font-sans text-ink">
    @if ($horizontal)
        {{ $slot }}
    @else
    <div class="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 sm:px-6">
        <header class="flex items-baseline justify-between gap-6 pt-10 pb-12 sm:pt-16" data-markdown-skip>
            <a href="{{ route('home') }}" class="relative font-serif text-xl before:absolute before:-inset-3">Holly Thackwray</a>

            <nav class="flex gap-6 text-sm text-muted">
                @foreach (['thoughts.*' => ['thoughts.index', 'Thoughts'], 'about' => ['about', 'About']] as $active => [$route, $label])
                    <a
                        href="{{ route($route) }}"
                        @class([
                            'relative transition-colors before:absolute before:-inset-x-3 before:-inset-y-3.5 hover:text-ink',
                            'text-ink' => request()->routeIs($active),
                        ])
                    >{{ $label }}</a>
                @endforeach
            </nav>
        </header>

        <main class="flex-1">{{ $slot }}</main>

        <footer class="mt-24 flex flex-wrap items-baseline justify-between gap-4 border-t border-rule py-8 text-sm text-muted" data-markdown-skip>
            <nav class="flex gap-5">
                @foreach (config('socials') as $social)
                    <a class="relative transition-colors before:absolute before:-inset-x-2 before:-inset-y-3.5 hover:text-ink" href="{{ $social['url'] }}" rel="me">{{ $social['name'] }}</a>
                @endforeach
                <a class="relative transition-colors before:absolute before:-inset-x-2 before:-inset-y-3.5 hover:text-ink" href="{{ url('/feed') }}">RSS</a>
            </nav>

            <span>&copy; {{ now()->year }} Holly Thackwray</span>
        </footer>
    </div>
    @endif
</body>
</html>
