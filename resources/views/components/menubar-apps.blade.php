{{--
    Glance, Cue and Wire as menu bar apps, the way they really live, each dropping down a demo of itself
    in the same Liquid Glass tiles as the real ones. Every line in them is made up and says so. Wire's
    stories stay fictional on purpose: no real company, no outcome, nothing that reads as recruiting
    claimants (see .claude/rules/content.md, Legal care).
--}}
@php($today = now(config('seo.location.timezone')))

<button type="button" class="menubar-item menubar-app" popovertarget="app-glance" aria-label="Glance" title="Glance" data-menu>
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /><circle cx="8" cy="8" r="2.2" fill="currentColor" /></svg>
</button>
<button type="button" class="menubar-item menubar-app" popovertarget="app-cue" aria-label="Cue" title="Cue" data-menu>
    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3h10a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 13 11H7.5L4 13.8V11H3a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 3 3Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /><path d="M5 6.2h6M5 8.3h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" /></svg>
</button>
<button type="button" class="menubar-item menubar-app" popovertarget="app-wire" aria-label="Wire" title="Wire" data-menu>
    <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="9" r="1.5" fill="currentColor" /><path d="M5.2 11.8a4 4 0 0 1 0-5.6M10.8 6.2a4 4 0 0 1 0 5.6M3 14a7 7 0 0 1 0-10M13 4a7 7 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /></svg>
</button>

<div id="app-glance" class="menu app-panel app-glance" popover data-align="right">
    <header class="app-head">
        <strong>{{ $today->format('l') }}</strong>
        <span>{{ $today->format('j F') }} | swept 09:12</span>
        <em>Draft to Hollsy is open in Mail.</em>
    </header>

    <section class="app-tile app-today" style="--tint: #34c759">
        <h4><i><svg viewBox="0 0 16 16"><path d="M3 4.5h1M3 8h1M3 11.5h1M6.5 4.5h6.5M6.5 8h6.5M6.5 11.5h6.5" /></svg></i>To do</h4>
        <div class="app-seg">
            <button type="button" data-show="personal">Personal</button>
            <button type="button" data-show="work" aria-pressed="true">Work</button>
            <button type="button" data-show="misc">Misc</button>
        </div>
        <div class="app-list">
            <label data-list="work"><input type="checkbox"> Teach Hollsy to swim faster</label>
            <label data-list="work"><input type="checkbox"> Give Steward his cap back</label>
            <label data-list="work"><input type="checkbox" checked> Add water to the website</label>
            <label data-list="personal" hidden><input type="checkbox" checked> Coffee</label>
            <label data-list="personal" hidden><input type="checkbox"> Find a hill in the Netherlands</label>
            <label data-list="misc" hidden><input type="checkbox"> Learn what a stroopwafel iron costs</label>
        </div>
        <form class="app-jot">
            <input name="jot" placeholder="Jot anything down" autocomplete="off" aria-label="Jot anything down">
        </form>
    </section>

    <section class="app-tile" style="--tint: #ff3b30">
        <h4><i><svg viewBox="0 0 16 16"><rect x="2.5" y="3.5" width="11" height="10" rx="2" /><path d="M2.5 7h11M5.5 2v2.5M10.5 2v2.5" /></svg></i>Calendar</h4>
        <h5 style="--tint: #ff9500">To follow up</h5>
        <div class="app-row"><p><b>Swim lesson with Hollsy</b><small>Ended 20 minutes ago</small></p><button type="button" class="app-pill" style="--tint: #ff9500" data-approve>Follow up</button></div>
        <div class="app-row"><p><b>Hat swap with Steward</b><small>Ended yesterday</small></p><button type="button" class="app-pill" style="--tint: #ff9500" data-approve>Follow up</button></div>
        <h5 style="--tint: #af52de">Suggested</h5>
        <div class="app-row"><p><b>Hat talks, round two</b><small>Tomorrow, 10:00 to 10:15</small></p><button type="button" class="app-pill" style="--tint: #34c759" data-approve>Add</button></div>
    </section>

    <section class="app-tile app-word" style="--tint: #ff9500">
        <h4><i><svg viewBox="0 0 16 16"><path d="M4.5 12.5 8 3.5l3.5 9M5.8 9.5h4.4" /></svg></i>Woord</h4>
        <h5>het</h5>
        <strong>uitwaaien</strong>
        <p>A walk in the wind to clear your head. Recommended before 14:00.</p>
    </section>

    <section class="app-tile" style="--tint: #0a84ff">
        <h4><i><svg viewBox="0 0 16 16"><rect x="2" y="4" width="12" height="8.5" rx="1.5" /><path d="m2.5 5 5.5 4 5.5-4" /></svg></i>Mail</h4>
        <div class="app-seg">
            <button type="button" data-show="reply" aria-pressed="true">To reply 1</button>
            <button type="button" data-show="waiting">Waiting on</button>
        </div>
        <div data-list="reply">
            <p><b>Hollsy</b>: 'Can I have the straw hat back?'</p>
            <p class="app-quiet">Draft: 'No. It suits me better. Kind regards, Holly.'</p>
            <div class="app-row"><span></span><button type="button" class="app-pill" style="--tint: #0a84ff" data-approve>Send</button></div>
        </div>
        <p data-list="waiting" class="app-quiet" hidden>Steward, about his cap. No reply yet. He's a rock.</p>
    </section>

    <section class="app-tile" style="--tint: #af52de">
        <h4><i><svg viewBox="0 0 16 16"><path class="app-fill" d="M8 2.5 9.3 6.7 13.5 8 9.3 9.3 8 13.5 6.7 9.3 2.5 8 6.7 6.7Z" /></svg></i>Meeting prep</h4>
        <h5>14:00, quarterly rock review</h5>
        <p><b>Steward</b> will bring up the cap. Have an answer ready.</p>
        <p class="app-quiet">Last time: He stood still for an hour. Nobody minuted it.</p>
    </section>

    <footer>A demo with made-up data. The real one knows too much.</footer>
</div>

<div id="app-cue" class="menu app-panel" popover data-align="right">
    <header class="app-head">
        <strong>Cue</strong>
        <span>Waiting for my yes: 2</span>
    </header>

    <section class="app-tile app-wide" style="--tint: #5e5ce6">
        <h4><i><svg viewBox="0 0 16 16"><path d="m10.5 3 2.5 2.5L6.5 12H4V9.5Z" /></svg></i>Drafts</h4>
        <div class="app-row"><p><span class="app-tag">LinkedIn</span> What a 16-pixel version of me taught me about scope</p><button type="button" class="app-pill" style="--tint: #0a84ff" data-approve>Approve</button></div>
        <div class="app-row"><p><span class="app-tag">X</span> Hollsy caught a fish. It was a thought about claimant registers.</p><button type="button" class="app-pill" style="--tint: #0a84ff" data-approve>Approve</button></div>
    </section>

    <section class="app-tile" style="--tint: #ffb800">
        <h4><i><svg viewBox="0 0 16 16"><path d="M6 12h4M6.5 14h3M8 2.5a4 4 0 0 0-2.3 7.3V10.5h4.6V9.8A4 4 0 0 0 8 2.5Z" /></svg></i>Ideas</h4>
        <ul class="app-dots">
            <li>Why every rock needs a cap</li>
            <li>Things I learned building a website with water in it</li>
        </ul>
    </section>

    <section class="app-tile" style="--tint: #30b0c7">
        <h4><i><svg viewBox="0 0 16 16"><circle cx="8" cy="9" r="1.2" /><path d="M5.2 11.8a4 4 0 0 1 0-5.6M10.8 6.2a4 4 0 0 1 0 5.6" /></svg></i>Press radar</h4>
        <p>Third question this week about what a claimant register is.</p>
        <p class="app-quiet">Time for an explainer.</p>
    </section>

    <section class="app-tile app-wide" style="--tint: #ff2d55">
        <h4><i><svg viewBox="0 0 16 16"><path d="M4.5 2.5h5l2 2v9h-7Z" /><path d="M6.5 8h3M6.5 10.5h3" /></svg></i>Weekly update</h4>
        <h5>Friday</h5>
        <p>Three of five sections written, one of them about Hollsy. Cut it.</p>
    </section>

    <footer>A demo with made-up data. Nothing goes out without my yes.</footer>
</div>

<div id="app-wire" class="menu app-panel" popover data-align="right">
    <header class="app-head">
        <strong>Wire</strong>
        <span>Every company here is made up</span>
    </header>

    <section class="app-tile" style="--tint: #ff3b30">
        <h4><i><svg viewBox="0 0 16 16"><path d="M8 3.5v5.5M8 12v.2" /></svg></i>Recall</h4>
        <p>Imaginary Toasters BV recalls 40.000 toasters that only brown one side.</p>
        <h5>Why it matters</h5>
        <p class="app-quiet">Same fault, lots of owners. The toast can testify.</p>
    </section>

    <section class="app-tile" style="--tint: #af52de">
        <h4><i><svg viewBox="0 0 16 16"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" /><path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" /></svg></i>Breach</h4>
        <p>Pretend Gym Co leaks its members' step counts. Most were zero.</p>
        <h5>Why it matters</h5>
        <p class="app-quiet">A breach with a list. The list is mostly embarrassing.</p>
    </section>

    <section class="app-tile" style="--tint: #0a84ff">
        <h4><i><svg viewBox="0 0 16 16"><path d="M8 3v10M5 13h6M3 5.5h10M4.5 5.5 3 9.5h3ZM11.5 5.5 10 9.5h3Z" /></svg></i>Regulator</h4>
        <p>Watchdog asks Fictional Kettles Ltd why its kettles only boil on Tuesdays.</p>
        <h5>Why it matters</h5>
        <p class="app-quiet">One cause, many small losses, Tuesdays excepted.</p>
    </section>

    <section class="app-tile" style="--tint: #34c759">
        <h4><i><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" /><path d="M9.8 5.8a2.5 2.5 0 1 0 0 4.4M5 7.2h3.5M5 8.8h3.5" /></svg></i>Funding</h4>
        <p>A funder hears a pitch about umbrellas that open inside out on purpose.</p>
        <h5>Why it matters</h5>
        <p class="app-quiet">Funders want evidence before they want umbrellas.</p>
    </section>

    <footer>A demo with made-up news. The real one reads the actual news so I don't have to.</footer>
</div>
