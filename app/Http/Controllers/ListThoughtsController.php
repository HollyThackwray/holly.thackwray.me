<?php

namespace App\Http\Controllers;

use App\Data\Thought;
use App\Services\ContentParser;
use App\Support\PageMeta;
use Illuminate\Contracts\View\View;

class ListThoughtsController extends Controller
{
    public function __invoke(ContentParser $parser, PageMeta $meta): View
    {
        $meta->title('Thoughts')->description(config('feed.feeds.main.description'));

        $thoughts = $parser->getThoughts();

        if (app()->environment('local')) {
            $thoughts = $parser->getScheduledThoughts()->reverse()->concat($thoughts);
        }

        return view('thoughts.index', [
            'thoughts' => $thoughts,
            'open' => $thoughts->first(fn (Thought $thought) => $thought->isPublished()),
        ]);
    }
}
