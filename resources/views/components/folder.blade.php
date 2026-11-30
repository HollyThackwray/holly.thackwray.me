@php($id = 'folder-'.\Illuminate\Support\Str::random(8))
<svg viewBox="0 0 104 86" {{ $attributes->class('w-12 transition-transform duration-150 ease-out group-hover:-translate-y-0.5') }} aria-hidden="true">
    <defs>
        <linearGradient id="{{ $id }}-back" gradientUnits="userSpaceOnUse" x1="0" y1="1" x2="0" y2="14">
            <stop offset="0" stop-color="#40b0e9" />
            <stop offset="1" stop-color="#2599d3" />
        </linearGradient>
        <linearGradient id="{{ $id }}-front" gradientUnits="userSpaceOnUse" x1="0" y1="15" x2="0" y2="86">
            <stop offset="0" stop-color="#58caf8" />
            <stop offset="0.5" stop-color="#47bced" />
            <stop offset="1" stop-color="#38b0e2" />
        </linearGradient>
    </defs>
    <path d="M0 5A5 5 0 0 1 5 0H29.5C31.5 0 32.5 0.4 33.8 1.1L39.6 4.9C41.4 6.1 42.4 7 44.5 7H96A8 8 0 0 1 104 15V40H0Z" fill="url(#{{ $id }}-back)" />
    <rect y="15" width="104" height="71" rx="6" fill="url(#{{ $id }}-front)" />
</svg>
