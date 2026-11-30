<x-layout>
    <section class="pb-16 sm:pb-24">
        <h1 class="font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-balance sm:text-6xl">I build the register of record for collective redress.</h1>

        <p class="mt-6 text-lg text-muted text-pretty sm:text-xl">
            Co-founder and CEO of <a class="link text-ink" href="https://steddle.com">Steddle</a>, which finds class actions early and builds the evidence the investors who pay for lawsuits need to back them.
        </p>

        <div class="mt-8 flex flex-wrap gap-3" data-markdown-skip>
            <a href="{{ route('thoughts.index') }}" class="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-medium text-paper transition-opacity hover:opacity-85">Read my writing</a>
            <a href="mailto:holly@steddle.com" class="inline-flex min-h-12 items-center rounded-full px-6 font-medium shadow-[0_0_0_1px_var(--color-rule)] transition-shadow hover:shadow-[0_0_0_1px_var(--color-muted)]">Email for press</a>
        </div>
    </section>

    <section class="grid gap-6 border-t border-rule py-12 sm:grid-cols-[10rem_1fr] sm:gap-10">
        <h2 class="font-serif text-2xl">What I talk about</h2>

        <div class="grid gap-6">
            @foreach ([
                'Collective redress as infrastructure' => 'Why redress needs a register of record, and what the industry builds next.',
                'How a class action gets found' => 'The years before anyone files: how scattered harm becomes evidence a funder can act on, and how a funder decides yes or no.',
                'Verified claimant registers and VCRS' => 'What it takes to prove who stands behind a claim, and why that standard is open.',
                'Access to justice, with receipts' => 'The valid harm that never becomes a case, and who loses by it.',
                'Building a Dutch company from New Zealand' => 'Running a company with cases across Europe and Australasia, while finishing a degree.',
            ] as $topic => $detail)
                <div>
                    <h3 class="font-medium">{{ $topic }}</h3>
                    <p class="mt-1 text-muted text-pretty">{{ $detail }}</p>
                </div>
            @endforeach
        </div>
    </section>

    <section class="border-t border-rule py-12">
        <div class="flex items-baseline justify-between gap-6">
            <h2 class="font-serif text-2xl">Writing</h2>
            @if ($thoughts->isNotEmpty())
                <a href="{{ route('thoughts.index') }}" class="link relative text-sm text-muted before:absolute before:-inset-x-2 before:-inset-y-3.5">All thoughts</a>
            @endif
        </div>

        <div class="mt-4">
            @if ($thoughts->isNotEmpty())
                <x-thought-list :thoughts="$thoughts" />
            @else
                <p class="text-muted">Nothing published yet.</p>
            @endif
        </div>
    </section>

    <section class="rounded-2xl bg-band p-6 sm:p-10">
        <h2 class="font-serif text-2xl">For press</h2>

        <p class="mt-3 text-pretty">
            For interviews and comment, email <a class="link" href="mailto:holly@steddle.com">holly@steddle.com</a>. I'm based in New Zealand and the Netherlands, mostly on CET.
        </p>

        <p class="mt-3 text-muted text-pretty">I don't comment on how any case will turn out, what a case or a claim is worth, Steddle's fees, or live cases beyond what's on the public record.</p>
    </section>
</x-layout>
