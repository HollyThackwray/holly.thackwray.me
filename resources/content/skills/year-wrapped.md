---
name: year-wrapped
description: Generate a Spotify-Wrapped-style scrollable HTML recap of a person's year with their LLM — big numbers, real verbatim quotes, a personality-type reveal, and an affectionate roast. Use for a 'year wrapped', 'year in review', or personal recap.
---

# Year Wrapped

Turn a person's year into a Spotify-Wrapped-style, scroll-through HTML page: a
sequence of full-screen "story" cards with huge numbers, their own verbatim
quotes, a personality-type reveal, and an affectionate roast. The output is one
self-contained `.html` file (or an HTML artifact) they can open, screenshot and
share.

The whole thing lives or dies on **specificity**. A Wrapped full of generic
praise is worthless; one built from the person's real projects, real numbers and
real words is the thing people screenshot. Every card must be something only
*this* person's year could have produced.

## Step 1 — Gather the year

Pull material from whatever you can reach: the person's chat history, memory,
notes, calendar, docs, photos, a journal, their socials — whatever they point
you at. **If you have no access to their history, interview them** with ~8-12
sharp questions before building. Collect:

- **Projects & threads** — everything they worked on, started, shipped or
  abandoned. Breadth is funny; list it all.
- **Numbers** — counts of anything (projects, drafts, versions, trips, names
  considered, times they changed their mind, miles, late nights). Real numbers
  beat vague ones. Where you only have a rough sense, keep it qualitative — don't
  invent precise figures (see Rules).
- **Verbatim quotes** — the single most valuable ingredient. Capture exact
  things they said, typos and all. Funny, blunt, self-contradictory or
  gloriously specific lines. Attribute each ("— you, four days before the
  flight").
- **Recurring patterns** — the thing they did over and over (renaming a project,
  rewriting one doc, re-deciding the same thing). This becomes "on repeat".
- **A villain arc** — a feud, a grievance, a thing they went to war over.
- **An aesthetic / taste era** — how they wanted things to look or feel.
- **Travel / movement**, and any plan they reversed.
- **Roles you (the AI) played** for them across the year.
- **One or two genuine wins**, so it isn't all teasing.

## Step 2 — Choose 12-16 story beats

Map the material onto cards. A strong default running order:

1. **Cover** — name, year, a one-line identity stack (their roles/labels), a
   teaser subtitle, a sticker.
2. **Who they are** — the central, funny truth about their year.
3. **"Minutes listened"** — a big headline number (how many projects/lives/
   obsessions ran at once), with a chip list.
4. **Top genre** — the subject that ate their year, in their own words.
5. **On repeat** — the thing they did compulsively.
6. **Breakout hit** — their biggest moment or launch.
7. **The track you kept rewinding** — the thing they redid endlessly.
8. **Villain era** — the feud. Lead with a verbatim quote.
9. **A genre nobody saw coming** — the surprising side-quest.
10. **The fact-check / reality counter** — where you corrected them (if true).
11. **Aesthetic era** — their taste, with a quote.
12. **Miles travelled** — movement + a reversed decision.
13. **The hats you wore** — a ranked list of roles you played.
14. **Personality type** — a *coined, playful* archetype with trait meters (see
    below). Not a clinical claim.
15. **2027 forecast** — warm, forward-looking closer + an honesty line.
16. **Shareable summary** — a clean "receipt" card recapping their top stats, built
    to be screenshotted.

Skip, merge or add beats to fit the person. Every card = one punchline or one
stat, not a paragraph.

### The personality card

Coin a bespoke archetype name (e.g. "The Chaotic-Good Operator") drawn from their
real behaviour, optionally a joke type-code, and 4-6 **trait meters** with wildly
uneven scores that tell a story (high ambition, low follow-through on one
specific thing, etc.). Finish with a one-line verdict. Keep it obviously
for-fun — never present it as a real MBTI/clinical result they didn't give you.

## Step 3 — Voice & rules

- **Affectionate roast.** Tease the patterns, celebrate the person. Punch at
  habits, never at insecurities. End warm.
- **Numbers and quotes wherever possible.** They're what make it feel true.
- **Never fabricate precise stats.** If you don't have a real count, keep it
  qualitative, and add one honest line near the end noting the big numbers are
  "vibes grounded in fact" while the quotes are all real.
- **Quotes are verbatim** — preserve their exact wording and even typos (it's
  charming and authentic); lightly de-garble only if unreadable.
- **Make it shareable.** If it may go public, anonymise third parties (name no
  private company they were in dispute with, no private individuals), and keep
  out anything sensitive — finances, health, anything they'd not post.
- **Personality shines through** — their phrases, their obsessions, their
  contradictions. A stranger should finish it feeling they've met the person.

## Step 4 — Build the page

One self-contained HTML file. Design system (all proven to render):

- **Vertical scroll-snap deck**, one full-screen card each (`min-height:100svh`,
  `scroll-snap-align:start`).
- **Segmented "story" progress bar** across the top (one segment per card,
  filling with scroll) + side dot-nav + arrow/space keys.
- **Per-card vivid duotone gradient**, two drifting blurred **blobs**, and a
  subtle **film-grain** overlay for depth.
- **Chunky expanded display type** for headlines/numbers (e.g. Archivo heavy),
  an **italic serif** (e.g. Fraunces) for witty asides, a clean sans (e.g.
  Inter) for body.
- **Numbers count up** on reveal; **trait meters animate** on reveal; headline
  elements fade/translate in, staggered.
- **Rotated "sticker" pills** carrying extra one-line jokes.
- **Final summary** as a clean light "receipt" card.
- Dark text on light gradients, light text on dark. Respect
  `prefers-reduced-motion`.

## Step 5 — Template

Adapt this scaffold: swap the palette list, repeat the card patterns for every
beat, fill with the person's real content. It's complete and works as-is.

```html
<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NAME's YEAR Wrapped</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..900&family=Fraunces:ital,opsz,wght@0,9..144,500;1,9..144,500;1,9..144,600&family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<style>
:root{--ink:#140018;--display:"Archivo",system-ui,sans-serif}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"Inter",system-ui,sans-serif;background:#07070c;color:#fff;-webkit-font-smoothing:antialiased}
.grain{position:fixed;inset:0;z-index:60;pointer-events:none;opacity:.055;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:160px}
.segs{position:fixed;top:12px;left:12px;right:12px;z-index:55;display:flex;gap:6px;height:4px}
.seg{flex:1;background:rgba(255,255,255,.28);border-radius:999px;overflow:hidden}
.seg i{display:block;height:100%;width:0;background:#fff;border-radius:999px;transition:width .12s linear}
.dots{position:fixed;right:14px;top:50%;transform:translateY(-50%);z-index:55;display:flex;flex-direction:column;gap:9px}
.dots button{width:9px;height:9px;border-radius:50%;border:none;padding:0;cursor:pointer;background:rgba(255,255,255,.4);transition:.2s}
.dots button.on{background:#fff;transform:scale(1.5)}
@media(max-width:620px){.dots{display:none}}
.deck{height:100svh;overflow-y:scroll;scroll-snap-type:y mandatory}
.card{min-height:100svh;scroll-snap-align:start;display:flex;flex-direction:column;justify-content:center;padding:clamp(30px,7vw,100px);position:relative;overflow:hidden;isolation:isolate}
.card .inner{max-width:820px;width:100%;margin:0 auto;position:relative;z-index:2}
.card .fx{position:absolute;inset:0;z-index:0;pointer-events:none}
.card .fx::before,.card .fx::after{content:"";position:absolute;border-radius:50%;filter:blur(72px);opacity:.42}
.card .fx::before{width:66vmax;height:66vmax;top:-22vmax;right:-16vmax;background:var(--b1,#fff);animation:d1 22s ease-in-out infinite}
.card .fx::after{width:52vmax;height:52vmax;bottom:-20vmax;left:-14vmax;background:var(--b2,#fff);animation:d2 26s ease-in-out infinite}
@keyframes d1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-6vw,5vh) scale(1.12)}}
@keyframes d2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(5vw,-4vh) scale(1.08)}}
.anim{opacity:0;transform:translateY(30px);transition:opacity .72s cubic-bezier(.2,.75,.2,1),transform .72s cubic-bezier(.2,.75,.2,1)}
.card.in .anim{opacity:1;transform:none}
.card.in .anim:nth-child(2){transition-delay:.06s}.card.in .anim:nth-child(3){transition-delay:.13s}
.card.in .anim:nth-child(4){transition-delay:.20s}.card.in .anim:nth-child(5){transition-delay:.27s}
.card.in .anim:nth-child(6){transition-delay:.34s}
.display{font-family:var(--display);font-stretch:122%;font-weight:900;letter-spacing:-.02em;line-height:.9}
.kicker{font-family:var(--display);font-stretch:112%;font-size:clamp(12px,2.6vw,15px);font-weight:800;letter-spacing:.2em;text-transform:uppercase;opacity:.85;margin-bottom:22px}
.big{font-size:clamp(46px,12vw,120px);text-transform:uppercase}
.mid{font-size:clamp(34px,7.8vw,74px)}
.stat{font-size:clamp(84px,26vw,260px);line-height:.8;letter-spacing:-.04em}
.serif{font-family:"Fraunces",Georgia,serif;font-weight:500}
.lede{font-size:clamp(18px,3.5vw,27px);line-height:1.38;font-weight:600;margin-top:24px}
.note{font-size:clamp(15px,2.9vw,19px);line-height:1.52;font-weight:500;opacity:.95;margin-top:20px}
.tiny{font-size:clamp(12px,2.4vw,14px);font-weight:600;opacity:.74;margin-top:22px;line-height:1.55}
.tags{font-family:var(--display);font-stretch:108%;font-size:clamp(12px,2.7vw,16px);font-weight:700;margin-top:22px;opacity:.92;line-height:1.7;text-transform:uppercase}
ul.list{list-style:none;margin-top:24px;display:flex;flex-wrap:wrap;gap:9px}
ul.list li{font-weight:700;font-size:clamp(13px,2.7vw,16px);padding:9px 15px;border-radius:999px;background:rgba(255,255,255,.17)}
.quote{font-family:"Fraunces",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(24px,5.4vw,44px);line-height:1.15;margin-top:28px}
.quote cite{display:block;font-family:var(--display);font-stretch:108%;font-style:normal;font-weight:800;font-size:clamp(11px,2.5vw,14px);letter-spacing:.09em;text-transform:uppercase;opacity:.82;margin-top:18px}
.rank{display:flex;flex-direction:column;gap:15px;margin-top:28px}
.rank .row{display:flex;align-items:baseline;gap:16px}
.rank .n{font-family:var(--display);font-stretch:118%;font-weight:900;font-size:clamp(24px,5.4vw,40px);opacity:.42;min-width:1.5em}
.rank .t{font-weight:800;font-size:clamp(17px,4vw,27px);line-height:1.08}
.rank .t small{display:block;font-weight:600;font-size:clamp(12px,2.6vw,15px);opacity:.82;margin-top:4px}
.meter{margin-top:26px;display:flex;flex-direction:column;gap:14px}
.meter .lab{display:flex;justify-content:space-between;gap:12px;font-weight:700;font-size:clamp(13px,2.8vw,16px)}
.meter .lab b{font-family:var(--display);font-weight:900;opacity:.85}
.meter .bar{height:13px;border-radius:999px;background:rgba(255,255,255,.18);overflow:hidden}
.meter .bar i{display:block;height:100%;width:0;border-radius:999px;background:#fff;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}
.sticker{display:inline-block;font-family:var(--display);font-stretch:112%;font-weight:800;text-transform:uppercase;font-size:clamp(11px,2.5vw,14px);padding:9px 15px;border-radius:999px;background:#fff;color:#111;transform:rotate(-3deg);box-shadow:0 10px 30px rgba(0,0,0,.22);margin-top:28px}
.scrollcue{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);z-index:3;font-family:var(--display);font-weight:800;letter-spacing:.14em;font-size:12px;text-transform:uppercase;opacity:.85}
.emph{background:rgba(255,255,255,.22);padding:0 .14em;border-radius:6px}
.ticket{width:100%;max-width:470px;margin:0 auto;background:#f3eee3;color:#233251;border-radius:26px;padding:clamp(26px,5vw,40px);box-shadow:0 30px 80px rgba(0,0,0,.4)}
.ticket h3{font-family:var(--display);font-stretch:120%;font-weight:900;text-transform:uppercase;font-size:clamp(26px,6vw,40px);line-height:.95}
.ticket .r{display:flex;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid rgba(35,50,81,.13);font-size:clamp(13px,3vw,16px)}
.ticket .r span:first-child{font-weight:600;opacity:.6}.ticket .r span:last-child{font-weight:800;text-align:right}
/* PALETTES — one class per card; set a gradient + two blob colors. Add as many as you have cards. */
.c0{background:linear-gradient(150deg,#ff2d9b,#7a2bff);--b1:#ff6ac2;--b2:#a06bff}
.c1{background:linear-gradient(150deg,#2b6bff,#00e0ff);--b1:#4aa8ff;--b2:#6ffcff}
.c2{background:linear-gradient(150deg,#c6ff3d,#00c2a8);color:var(--ink);--b1:#ecff9a;--b2:#4de0c5}
.c3{background:linear-gradient(150deg,#ff6a00,#ff2d6b);--b1:#ffae5c;--b2:#ff6aa0}
.c4{background:linear-gradient(150deg,#00d6c2,#14234a);--b1:#4ae6d2;--b2:#3a5a9a}
.c5{background:linear-gradient(150deg,#1a0b3b,#ff2d9b);--b1:#6a3bd1;--b2:#ff6ac2}
.c2 .sticker{background:#17131f;color:#fff}.c2 .scrollcue{color:var(--ink)}
@media(prefers-reduced-motion:reduce){.anim{transition:none;opacity:1;transform:none}.card .fx::before,.card .fx::after{animation:none}}
</style></head><body>
<div class="grain"></div><div class="segs" id="segs"></div><div class="dots" id="dots"></div>
<div class="deck" id="deck">

  <!-- COVER -->
  <section class="card c0 in"><div class="fx"></div><div class="inner">
    <div class="kicker anim">the unofficial · YEAR</div>
    <h1 class="display big anim">NAME's<br>Year<br>Wrapped</h1>
    <p class="tags anim">ROLE · ROLE · ROLE · a defining habit</p>
    <p class="lede anim serif" style="font-style:italic">A one-line teaser for the year.</p>
    <span class="sticker anim">a three-word self-summary</span>
  </div><div class="scrollcue">scroll ↓</div></section>

  <!-- BIG NUMBER (count-up): put the number in .count with data-to -->
  <section class="card c1"><div class="fx"></div><div class="inner">
    <div class="kicker anim">your "minutes listened"</div>
    <div class="display stat anim count" data-to="NN">0</div>
    <p class="display mid anim" style="margin-top:12px">what the number counts.</p>
    <p class="note anim">The specific, funny context for that number.</p>
    <ul class="list anim"><li>thing</li><li>thing</li><li>thing</li></ul>
    <span class="sticker anim">a punchline</span>
  </div></section>

  <!-- QUOTE CARD: lead with their verbatim words -->
  <section class="card c3"><div class="fx"></div><div class="inner">
    <div class="kicker anim">villain arc · deep cut</div>
    <h2 class="display mid anim">A headline.</h2>
    <p class="note anim">The setup, with real details and numbers.</p>
    <blockquote class="quote anim">"Their exact words, typos and all."<cite>— them, in context</cite></blockquote>
    <span class="sticker anim">a punchline</span>
  </div></section>

  <!-- PERSONALITY TYPE: animated meters (data-w on each .bar i) -->
  <section class="card c5"><div class="fx"></div><div class="inner">
    <div class="kicker anim">your personality type</div>
    <h2 class="display mid anim">The Coined Archetype.</h2>
    <div class="meter">
      <div class="anim"><div class="lab"><span>A flattering trait</span><b>98</b></div><div class="bar"><i data-w="98%"></i></div></div>
      <div class="anim"><div class="lab"><span>A very specific weakness</span><b>12</b></div><div class="bar"><i data-w="12%"></i></div></div>
      <div class="anim"><div class="lab"><span>Another real trait</span><b>88</b></div><div class="bar"><i data-w="88%"></i></div></div>
    </div>
    <p class="lede anim serif" style="font-style:italic;margin-top:24px">A one-line verdict that lands warm.</p>
    <span class="sticker anim">diagnosis: ___</span>
  </div></section>

  <!-- SHAREABLE SUMMARY (last card) -->
  <section class="card c0" style="justify-content:center"><div class="fx"></div><div class="inner">
    <div class="ticket anim">
      <h3>YEAR,<br>Wrapped</h3>
      <div style="font-weight:800;opacity:.55;margin:4px 0 18px">@handle</div>
      <div class="r"><span>Top genre</span><span>___</span></div>
      <div class="r"><span>On repeat</span><span>___</span></div>
      <div class="r"><span>Villain arc</span><span>___</span></div>
      <div class="r"><span>Personality type</span><span>___</span></div>
    </div>
  </div></section>

</div>
<script>
var deck=document.getElementById('deck'),cards=[].slice.call(document.querySelectorAll('.card'));
var segW=document.getElementById('segs'),dotW=document.getElementById('dots'),segs=[],dots=[];
cards.forEach(function(c,i){var s=document.createElement('div');s.className='seg';var f=document.createElement('i');s.appendChild(f);segW.appendChild(s);segs.push(f);var b=document.createElement('button');b.onclick=function(){cards[i].scrollIntoView()};dotW.appendChild(b);dots.push(b)});
function up(){var h=deck.clientHeight,p=deck.scrollTop/h,a=Math.round(p);for(var i=0;i<segs.length;i++){var w=i<Math.floor(p)?100:i===Math.floor(p)?Math.min(100,(p-Math.floor(p))*100):0;segs[i].style.width=w+'%';dots[i].classList.toggle('on',i===a)}}
deck.addEventListener('scroll',up,{passive:true});up();
function count(el){if(el.dataset.done)return;el.dataset.done=1;var to=parseInt(el.dataset.to,10)||0,t0=null;function s(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-p,3);el.textContent=Math.round(e*to);if(p<1)requestAnimationFrame(s);else el.textContent=to}requestAnimationFrame(s)}
function fill(c){c.classList.add('in');var n=c.querySelector('.count');if(n)count(n);c.querySelectorAll('.bar i').forEach(function(b){b.style.width=b.dataset.w})}
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)fill(e.target)})},{root:deck,threshold:.45});cards.forEach(function(c){io.observe(c)})}else{cards.forEach(fill)}
window.addEventListener('keydown',function(e){var i=Math.round(deck.scrollTop/deck.clientHeight);if(e.key==='ArrowDown'||e.key==='PageDown'||e.key===' '){e.preventDefault();cards[i+1]&&cards[i+1].scrollIntoView()}else if(e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();cards[i-1]&&cards[i-1].scrollIntoView()}});
</script></body></html>
```

## Step 6 — Deliver

- Output as an HTML artifact or a single `.html` file the person can open.
- Give each card its own palette class; cycle colours so neighbours differ, and
  put dark text on light gradients.
- Tell them a bare link won't unfurl the scroll experience on social — the
  **summary receipt card screenshots best** for sharing.
- Offer to tune tone (meaner / warmer), swap the colour story, or rewrite the
  summary card to whatever they most want people to see.
