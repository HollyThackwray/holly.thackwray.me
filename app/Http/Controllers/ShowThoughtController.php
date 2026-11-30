<?php

namespace App\Http\Controllers;

use App\Data\Thought;
use App\Markdown\MarkdownAnswer;
use App\Services\ContentParser;
use App\Support\PageMeta;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class ShowThoughtController extends Controller
{
    public function __invoke(Request $request, string $slug, ContentParser $parser, PageMeta $meta): View|Response
    {
        $thought = $parser->getThought($slug);

        abort_unless($thought, Response::HTTP_NOT_FOUND);

        if (MarkdownAnswer::wanted($request)) {
            return MarkdownAnswer::post($thought);
        }

        $meta->title($thought->metadata('title') ?? $thought->title)
            ->description($thought->metadata('description') ?? $thought->description)
            ->image($thought->image)
            ->article($thought->publishedAt, $thought->updatedAt);

        return view('thoughts.show', [
            'thought' => $thought,
            'moreThoughts' => $parser->getThoughts()
                ->reject(fn (Thought $other) => $other->slug === $slug)
                ->take(3),
        ]);
    }
}
