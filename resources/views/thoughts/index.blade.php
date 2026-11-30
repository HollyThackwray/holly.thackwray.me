<x-layout>
    <section class="pb-10">
        <h1 class="font-serif text-4xl leading-[1.05] tracking-[-0.01em] sm:text-6xl">Thoughts</h1>

        <p class="mt-6 text-lg text-muted text-pretty sm:text-xl">{{ config('feed.feeds.main.description') }}</p>
    </section>

    @if ($thoughts->isNotEmpty())
        <x-thought-list :thoughts="$thoughts" />
    @else
        <p class="border-t border-rule pt-8 text-muted">Nothing published yet.</p>
    @endif
</x-layout>
