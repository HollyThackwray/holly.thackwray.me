<?php

namespace App\Http\Controllers;

use App\Markdown\MarkdownAnswer;
use App\Markdown\MarkdownUrl;
use App\Services\ContentParser;
use Closure;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Cache;
use Spatie\MarkdownResponse\HtmlToMarkdownConverter;
use Spatie\Sitemap\Sitemap;
use Spatie\Sitemap\Tags\Url;

/** Rendered per request from the content, so they never fall behind the site. */
class AgentFilesController extends Controller
{
    /** The pages besides the home page that no content file lists. */
    private const PAGES = [
        '/about' => 'About',
        '/thoughts' => 'Thoughts',
        '/skills/year-wrapped' => 'Your year with AI, wrapped: a skill for any AI',
        '/low-moon' => 'Low Moon: privacy and support',
        '/loose-limbs' => 'Loose Limbs: privacy and support',
    ];

    public function sitemap(ContentParser $parser): Response
    {
        $body = $this->cached('sitemap', function () use ($parser): string {
            $base = $this->baseUrl();

            $sitemap = Sitemap::create()->add(Url::create($base.'/')->setPriority(1.0));

            foreach (array_keys(self::PAGES) as $path) {
                $sitemap->add(Url::create($base.$path)->setPriority(0.8));
            }

            foreach ($parser->getThoughts() as $thought) {
                $sitemap->add(Url::create("{$base}/thought/{$thought->slug}")->setLastModificationDate($thought->updatedAt ?? $thought->publishedAt)->setPriority(0.7));
            }

            return $sitemap->render();
        });

        return response($body, 200, ['Content-Type' => 'application/xml']);
    }

    public function llms(ContentParser $parser): Response
    {
        return $this->text($this->cached('llms', fn (): string => implode("\n", [
            ...$this->index($parser),
            '',
            '## Full text',
            '',
            '- [llms-full.txt]('.$this->baseUrl().'/llms-full.txt): the About page and every thought above, in full.',
        ])."\n"));
    }

    public function llmsFull(ContentParser $parser, HtmlToMarkdownConverter $converter): Response
    {
        $body = $this->cached('llms.full', function () use ($parser, $converter): string {
            $lines = [
                ...$this->index($parser),
                '', '---', '', '## Full content', '',
                'URL: '.$this->baseUrl().'/about', '', trim($converter->convert(view('about')->render())), '', '---', '',
            ];

            foreach ($parser->getThoughts() as $thought) {
                $lines = [
                    ...$lines,
                    "### {$thought->title}",
                    '',
                    'URL: '.$this->baseUrl()."/thought/{$thought->slug}",
                    'Published: '.$thought->publishedAt->format('Y-m-d'),
                    ...($thought->updatedAt ? ['Updated: '.$thought->updatedAt->format('Y-m-d')] : []),
                    '',
                    trim($thought->content),
                    '',
                    '---',
                    '',
                ];
            }

            return implode("\n", $lines)."\n";
        });

        return $this->text($body);
    }

    /** @return list<string> */
    private function index(ContentParser $parser): array
    {
        $baseUrl = $this->baseUrl();

        $lines = ['# '.config('seo.name'), '', '> '.config('seo.description'), '', '## Thoughts', ''];

        foreach ($parser->getThoughts() as $thought) {
            $lines[] = "- [{$thought->title}](".MarkdownUrl::of("{$baseUrl}/thought/{$thought->slug}")."): {$thought->description} ({$thought->publishedAt->format('Y-m-d')})";
        }

        array_push($lines, '', '## Pages', '', '- [Home]('.MarkdownUrl::of($baseUrl).')');

        foreach (self::PAGES as $path => $title) {
            $lines[] = "- [{$title}](".MarkdownUrl::of($baseUrl.$path).')';
        }

        array_push($lines, '', '## Links', '', "- Feed: {$baseUrl}/feed");

        foreach (config('socials') as $social) {
            $lines[] = "- {$social['name']}: {$social['url']}";
        }

        return $lines;
    }

    /**
     * Stated, never taken from the request: these responses are cached under
     * one key for every visitor, so a forged Host header would be served to all.
     */
    private function baseUrl(): string
    {
        return rtrim(config('app.url'), '/');
    }

    private function text(string $body): Response
    {
        return MarkdownAnswer::make($body, 'text/plain');
    }

    private function cached(string $key, Closure $build): string
    {
        if (app()->environment('local')) {
            return $build();
        }

        return Cache::flexible("agent-files.{$key}", [3600, 86400], $build);
    }
}
