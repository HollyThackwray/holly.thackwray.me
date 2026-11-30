{{--
    Glance, Cue and Wire as menu bar apps, the way they really live, each dropping down a demo of itself.
    Every line in them is made up and says so. Wire's stories stay fictional on purpose: no real company,
    no outcome, nothing that reads as recruiting claimants (see .claude/rules/content.md, Legal care).
--}}
<button type="button" class="menubar-item menubar-app" popovertarget="app-glance" aria-label="Glance" title="Glance" data-menu>
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /><circle cx="8" cy="8" r="2.2" fill="currentColor" /></svg>
</button>
<button type="button" class="menubar-item menubar-app" popovertarget="app-cue" aria-label="Cue" title="Cue" data-menu>
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3h10a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 13 11H7.5L4 13.8V11H3a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 3 3Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /><path d="M5 6.2h6M5 8.3h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" /></svg>
</button>
<button type="button" class="menubar-item menubar-app" popovertarget="app-wire" aria-label="Wire" title="Wire" data-menu>
    <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="9" r="1.5" fill="currentColor" /><path d="M5.2 11.8a4 4 0 0 1 0-5.6M10.8 6.2a4 4 0 0 1 0 5.6M3 14a7 7 0 0 1 0-10M13 4a7 7 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
</button>

<div id="app-glance" class="menu app-panel" popover data-align="right">
    <header><strong>Glance</strong><span>Today</span></header>

    <section>
        <h4>Today</h4>
        <label><input type="checkbox" checked> Coffee</label>
        <label><input type="checkbox"> Teach Hollsy to swim faster</label>
        <label><input type="checkbox"> Give Steward his cap back</label>
        <label><input type="checkbox"> Find a hill in the Netherlands</label>
    </section>

    <section>
        <h4>Needs a reply</h4>
        <p><b>Hollsy</b>: 'Can I have the straw hat back?'</p>
        <p class="app-suggest">Suggested: 'No. It suits me better. Kind regards, Holly.'</p>
    </section>

    <section>
        <h4>Prep for 14:00</h4>
        <p><b>Steward</b>, quarterly rock review. He'll bring up the cap. Have an answer ready.</p>
    </section>

    <section>
        <h4>Dutch word of the day</h4>
        <p><b>uitwaaien</b>: A walk in the wind to clear your head. Recommended before 14:00.</p>
    </section>

    <footer>A demo with made-up data. The real one knows too much.</footer>
</div>

<div id="app-cue" class="menu app-panel" popover data-align="right">
    <header><strong>Cue</strong><span>Waiting for my yes: 2</span></header>

    <section>
        <h4>Drafts</h4>
        <div class="app-draft">
            <p><span class="app-tag">LinkedIn</span> What a 16-pixel version of me taught me about scope</p>
            <button type="button" data-approve>Approve</button>
        </div>
        <div class="app-draft">
            <p><span class="app-tag">X</span> Hollsy caught a fish. It was a thought about claimant registers.</p>
            <button type="button" data-approve>Approve</button>
        </div>
    </section>

    <section>
        <h4>Ideas</h4>
        <p>Why every rock needs a cap</p>
        <p>Things I learned building a website with water in it</p>
    </section>

    <section>
        <h4>Press radar</h4>
        <p>Third question this week about what a claimant register is. Time for an explainer.</p>
    </section>

    <section>
        <h4>Weekly update</h4>
        <p>Friday. Three of five sections written, one of them about Hollsy. Cut it.</p>
    </section>

    <footer>A demo with made-up data. Nothing goes out without my yes.</footer>
</div>

<div id="app-wire" class="menu app-panel" popover data-align="right">
    <header><strong>Wire</strong><span>Every company here is made up</span></header>

    <section class="app-stream">
        <article>
            <p><span class="app-tag">Recall</span> Imaginary Toasters BV recalls 40.000 toasters that only brown one side.</p>
            <p class="app-why">Why it matters: Same fault, lots of owners. The toast can testify.</p>
        </article>
        <article>
            <p><span class="app-tag">Breach</span> Pretend Gym Co leaks its members' step counts. Most were zero.</p>
            <p class="app-why">Why it matters: A breach with a list. The list is mostly embarrassing.</p>
        </article>
        <article>
            <p><span class="app-tag">Regulator</span> Watchdog asks Fictional Kettles Ltd why its kettles only boil on Tuesdays.</p>
            <p class="app-why">Why it matters: One cause, many small losses, Tuesdays excepted.</p>
        </article>
        <article>
            <p><span class="app-tag">Funding</span> A funder hears a pitch about umbrellas that open inside out on purpose.</p>
            <p class="app-why">Why it matters: Funders want evidence before they want umbrellas.</p>
        </article>
    </section>

    <footer>A demo with made-up news. The real one reads the actual news so I don't have to.</footer>
</div>
