<?php

use App\Services\ContentParser;

beforeEach(function () {
    $this->app->instance(ContentParser::class, new ContentParser(
        base_path('tests/fixtures/thoughts'),
        base_path('tests/fixtures/drafts'),
    ));
});

test('the home page lists published thoughts and leaves scheduled ones out', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('How a case gets found')
        ->assertDontSee('Not yet');
});

test('the newsletter signup posts the address straight to Buttondown', function () {
    $this->get('/')
        ->assertOk()
        ->assertSee('action="https://buttondown.com/api/emails/embed-subscribe/thackwray"', false)
        ->assertSee('name="email"', false)
        ->assertSee('name="embed" value="1"', false);
});

test('the about and thoughts pages render', function (string $path) {
    $this->get($path)->assertOk()->assertSee('Holly Thackwray');
})->with(['/about', '/thoughts']);

test('a published thought renders with its search title and article meta', function () {
    $this->get('/thought/how-a-case-gets-found')
        ->assertOk()
        ->assertSee('~/thoughts/how-a-case-gets-found.md')
        ->assertSee('<strong>early</strong>', false)
        ->assertSee('<title data-markdown-skip>How a class action gets found before anyone files | Holly Thackwray</title>', false)
        ->assertSee('<meta property="og:type" content="article" />', false)
        ->assertSee('"@type":"BlogPosting"', false);
});

test('a scheduled thought is not found outside local', function () {
    $this->get('/thought/not-yet')->assertNotFound();
});

test('drafts are not served outside local', function () {
    $this->get('/drafts')->assertNotFound();
    $this->get('/draft/a-draft')->assertNotFound();
});

test('a thought answers with its file as written', function () {
    $this->get('/thought/how-a-case-gets-found.md')
        ->assertOk()
        ->assertHeader('Content-Type', 'text/markdown; charset=UTF-8')
        ->assertContent("# How a case gets found\n\nThe hard part happens **early**. Read [the standard](https://vcrs.org).\n");
});

test('the year wrapped page gives a line to paste into any AI, pointing at the skill file', function () {
    $this->get('/skills/year-wrapped')
        ->assertOk()
        ->assertSee('~/skills/year-wrapped', false)
        ->assertSee('Read '.url('/skills/year-wrapped.md').' and follow it', false)
        ->assertSee('name: year-wrapped');
});

test('the year wrapped skill answers as its file, ready to save as SKILL.md', function () {
    $this->get('/skills/year-wrapped.md')
        ->assertOk()
        ->assertHeader('Content-Type', 'text/markdown; charset=UTF-8')
        ->assertContent(file_get_contents(resource_path('content/skills/year-wrapped.md')));
});

test('the page the App Store links to for a game holds its privacy policy and support address', function (string $path, string $game) {
    $this->get($path)
        ->assertOk()
        ->assertSee("{$game} doesn't collect any data.", false)
        ->assertSee('mailto:holly@thackwray.me', false);

    expect($this->get("{$path}.md")->assertOk()->getContent())
        ->toContain("{$game} doesn't collect any data.")
        ->not->toContain('About me');
})->with([
    ['/low-moon', 'Low Moon'],
    ['/loose-limbs', 'Loose Limbs'],
]);

test('a head request leaves the markdown intact for the next reader', function () {
    $this->call('HEAD', '/about.md')->assertOk();

    expect($this->get('/about.md')->getContent())->toContain('Righted');
});

test('the home page answers in markdown without the site chrome', function () {
    $markdown = $this->get('/index.md')
        ->assertOk()
        ->assertHeader('Content-Type', 'text/markdown; charset=UTF-8')
        ->getContent();

    expect($markdown)
        ->toContain("Justice shouldn't be a luxury product. I'm building Steddle to change that.")
        ->not->toContain('](#steddle)')
        ->not->toContain('RSS');
});

test('llms.txt indexes the published thoughts', function () {
    $this->get('/llms.txt')
        ->assertOk()
        ->assertSee('[How a case gets found]('.config('app.url').'/thought/how-a-case-gets-found.md)', false)
        ->assertDontSee('Not yet');
});

test('llms-full.txt carries the about page and every thought in full', function () {
    $this->get('/llms-full.txt')
        ->assertOk()
        ->assertSee('Righted')
        ->assertSee('The hard part happens **early**.', false);
});

test('the sitemap lists the pages and published thoughts', function () {
    $this->get('/sitemap.xml')
        ->assertOk()
        ->assertSee(config('app.url').'/about', false)
        ->assertSee(config('app.url').'/skills/year-wrapped', false)
        ->assertSee(config('app.url').'/low-moon', false)
        ->assertSee(config('app.url').'/loose-limbs', false)
        ->assertSee(config('app.url').'/thought/how-a-case-gets-found', false)
        ->assertDontSee('not-yet');
});

test('the feed carries published thoughts', function () {
    $this->get('/feed')
        ->assertOk()
        ->assertSee('How a case gets found')
        ->assertDontSee('Not yet');
});

test('the feed opens in a browser as a page, through a stylesheet the site serves', function () {
    $feed = $this->get('/feed')->assertOk()->getContent();

    expect($feed)->toMatch('/<\?xml-stylesheet href="([^"]+)"/');
    preg_match('/<\?xml-stylesheet href="([^"]+)"/', $feed, $match);
    expect(public_path(ltrim($match[1], '/')))->toBeFile();
});

test('thoughts still render once they come back from the cache', function () {
    config(['cache.default' => 'file']);
    cache()->flush();

    $this->get('/')->assertOk();
    $this->get('/')->assertOk()->assertSee('How a case gets found');

    cache()->flush();
});

test('a thought changed after it was cached shows its new text', function () {
    config(['cache.default' => 'array']);
    $path = storage_path('framework/testing/thoughts');
    File::copyDirectory(base_path('tests/fixtures/thoughts'), $path);
    $this->app->instance(ContentParser::class, new ContentParser($path));
    $file = "{$path}/how-a-case-gets-found.md";

    $this->get('/')->assertSee('How a case gets found');

    File::put($file, str_replace('title: How a case gets found', 'title: How a case gets proven', File::get($file)));
    touch($file, time() + 60);

    $this->get('/')->assertSee('How a case gets proven')->assertDontSee('How a case gets found');

    File::deleteDirectory($path);
});
