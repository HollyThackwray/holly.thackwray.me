<?php

namespace App\Markdown;

use App\Data\Thought;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * A text answer for agents, with the headers spatie/laravel-markdown-response
 * puts on the pages it converts: the token estimate and the AI-use signal.
 */
class MarkdownAnswer
{
    public static function wanted(Request $request): bool
    {
        return (bool) app(config('markdown-response.detection.detector'))($request);
    }

    /** A thought or draft as its file is written, under its title. */
    public static function post(Thought $thought): Response
    {
        return self::make("# {$thought->title}\n\n".trim($thought->content)."\n", headers: [
            'Vary' => 'Accept',
            'X-Robots-Tag' => 'noindex',
        ]);
    }

    /** @param  array<string, string>  $headers */
    public static function make(string $body, string $type = 'text/markdown', array $headers = []): Response
    {
        $signals = collect(config('markdown-response.content_signals', []))
            ->map(fn (string $value, string $key): string => "{$key}={$value}")
            ->implode(', ');

        return new Response($body, 200, array_filter([
            'Content-Type' => "{$type}; charset=UTF-8",
            'X-Markdown-Tokens' => (string) (int) ceil(mb_strlen($body) / 4),
            'Content-Signal' => $signals !== '' ? $signals : null,
            ...$headers,
        ]));
    }
}
