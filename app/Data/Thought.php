<?php

namespace App\Data;

use Carbon\Carbon;
use Illuminate\Support\HtmlString;
use Illuminate\Support\Str;
use League\CommonMark\Extension\ExternalLink\ExternalLinkExtension;
use Spatie\Feed\Feedable;
use Spatie\Feed\FeedItem;
use Spatie\LaravelMarkdown\MarkdownRenderer;

class Thought implements Feedable
{
    /**
     * @param  list<string>  $categories
     * @param  array{title?: string, description?: string}  $meta
     */
    public function __construct(
        public readonly string $title,
        public readonly string $slug,
        public readonly string $description,
        public readonly ?string $image,
        public readonly array $categories,
        public readonly ?Carbon $publishedAt,
        public readonly array $meta,
        public readonly string $content,
        public readonly ?Carbon $updatedAt = null,
    ) {}

    /** Null rather than an empty string, so a caller's ?? reaches its fallback. */
    public function metadata(string $field): ?string
    {
        return ($this->meta[$field] ?? null) ?: null;
    }

    public function isPublished(): bool
    {
        return $this->publishedAt !== null && $this->publishedAt->isPast();
    }

    public function isScheduled(): bool
    {
        return $this->publishedAt !== null && $this->publishedAt->isFuture();
    }

    public function htmlContent(): HtmlString
    {
        $renderer = app(MarkdownRenderer::class)
            ->addExtension(new ExternalLinkExtension)
            ->commonmarkOptions([
                'external_link' => [
                    'internal_hosts' => Str::after(config('app.url'), '://'),
                    'open_in_new_window' => true,
                    'html_class' => 'external-link',
                    'nofollow' => '',
                    'noopener' => 'external',
                    'noreferrer' => 'external',
                ],
            ]);

        return new HtmlString($renderer->toHtml($this->content));
    }

    public function toFeedItem(): FeedItem
    {
        return FeedItem::create()
            ->id(route('thoughts.show', $this->slug))
            ->title($this->title)
            ->summary($this->description)
            ->updated($this->updatedAt ?? $this->publishedAt)
            ->link(route('thoughts.show', $this->slug))
            ->authorName(config('seo.name'));
    }
}
