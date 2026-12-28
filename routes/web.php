<?php

use App\Http\Controllers\AgentFilesController;
use App\Http\Controllers\ListThoughtsController;
use App\Http\Controllers\ShowHomeController;
use App\Http\Controllers\ShowThoughtController;
use App\Http\Controllers\SignGuestbookController;
use App\Markdown\MarkdownAnswer;
use App\Services\ContentParser;
use App\Support\PageMeta;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Spatie\MarkdownResponse\Middleware\ProvideMarkdownResponse;

Route::feeds();

// Three lines per visitor every ten minutes is plenty for a person and too few for a spammer.
Route::post('/guestbook', SignGuestbookController::class)->middleware('throttle:3,10')->name('guestbook.sign');

Route::get('/sitemap.xml', [AgentFilesController::class, 'sitemap'])->name('sitemap');
Route::get('/llms.txt', [AgentFilesController::class, 'llms'])->name('llms');
Route::get('/llms-full.txt', [AgentFilesController::class, 'llmsFull'])->name('llms.full');

// Retired as a duplicate of the claimant register post.
Route::permanentRedirect('/thought/prove-your-claimants-exist', '/thought/what-a-court-now-expects-from-a-claimant-register');

// Every page also answers in markdown, at its `.md` address (`/index.md` for home) or to `Accept: text/markdown`.
Route::middleware(ProvideMarkdownResponse::class)->group(function () {
    Route::get('/', ShowHomeController::class)->name('home');

    Route::get('/about', function (PageMeta $meta) {
        $meta->title('About')->description(config('seo.description'));

        return view('about');
    })->name('about');

    Route::get('/thoughts', ListThoughtsController::class)->name('thoughts.index');

    // A skill anyone can hand their AI: its markdown is the skill file itself, so the page's one-line prompt points there.
    Route::get('/skills/year-wrapped', function (Request $request, PageMeta $meta) {
        $skill = file_get_contents(resource_path('content/skills/year-wrapped.md'));

        if (MarkdownAnswer::wanted($request)) {
            return MarkdownAnswer::make($skill, headers: ['Vary' => 'Accept', 'X-Robots-Tag' => 'noindex']);
        }

        $meta->title('Your year with AI, wrapped')
            ->description('A skill that has any AI turn your year together into a Spotify Wrapped: big numbers, your own words quoted back at you, a personality type and a gentle roast.');

        return view('skills.year-wrapped', ['skill' => $skill]);
    })->withoutMiddleware(ProvideMarkdownResponse::class)->name('skills.year-wrapped');

    Route::get('/low-moon', function (PageMeta $meta) {
        $meta->title('Low Moon: privacy and support')
            ->description("Privacy and support for Low Moon, a one-touch iPhone game. It doesn't collect any data.");

        return view('low-moon');
    })->name('low-moon');

    Route::get('/loose-limbs', function (PageMeta $meta) {
        $meta->title('Loose Limbs: privacy and support')
            ->description("Privacy and support for Loose Limbs, an iPhone game about drawing a path. It doesn't collect any data.");

        return view('loose-limbs');
    })->name('loose-limbs');

    // A thought answers markdown itself, from the file as written.
    Route::get('/thought/{slug}', ShowThoughtController::class)
        ->withoutMiddleware(ProvideMarkdownResponse::class)
        ->name('thoughts.show');
});

if (app()->environment('local')) {
    Route::get('/drafts', fn (ContentParser $parser) => view('drafts.index', [
        'drafts' => $parser->getDrafts(),
        'scheduled' => $parser->getScheduledThoughts(),
    ]))->name('drafts.index');

    Route::get('/draft/{slug}', function (Request $request, string $slug, ContentParser $parser, PageMeta $meta) {
        $draft = $parser->getDraft($slug);

        abort_unless($draft, 404);

        if (MarkdownAnswer::wanted($request)) {
            return MarkdownAnswer::post($draft);
        }

        $meta->title($draft->title)->description($draft->description);

        return view('thoughts.show', ['thought' => $draft, 'moreThoughts' => collect()]);
    })->name('drafts.show');

    // The page public/og-image.png is screenshotted from: see README.
    Route::get('/og', fn () => view('og'))->name('og');
}
