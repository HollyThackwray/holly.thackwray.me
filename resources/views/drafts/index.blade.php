<x-layout>
    <section class="pb-10">
        <h1 class="font-serif text-4xl leading-[1.05] sm:text-6xl">Drafts</h1>

        <p class="mt-6 text-lg text-muted sm:text-xl">Local only. {{ $scheduled->count() }} scheduled, {{ $drafts->count() }} {{ Str::plural('draft', $drafts->count()) }}.</p>
    </section>

    @if ($scheduled->isNotEmpty())
        <section class="border-t border-rule py-10">
            <h2 class="font-serif text-2xl">Scheduled</h2>

            <div class="mt-4">
                <x-thought-list :thoughts="$scheduled" />
            </div>
        </section>
    @endif

    <section class="border-t border-rule py-10">
        <h2 class="font-serif text-2xl">Drafts</h2>

        <div class="mt-4">
            @if ($drafts->isNotEmpty())
                <x-thought-list :thoughts="$drafts" route="drafts.show" />
            @else
                <p class="text-muted">No drafts.</p>
            @endif
        </div>
    </section>
</x-layout>
