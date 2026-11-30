<?php

namespace App\Support;

use App\Markdown\MarkdownUrl;
use Carbon\CarbonInterface;
use Spatie\MarkdownResponse\Middleware\ProvideMarkdownResponse;

/** Bound once per request, set from a controller, read by <x-meta>. */
class PageMeta
{
    private ?string $title = null;

    private ?string $description = null;

    private ?string $image = null;

    private bool $article = false;

    private ?CarbonInterface $published = null;

    private ?CarbonInterface $updated = null;

    public function title(?string $title): static
    {
        $this->title = $title;

        return $this;
    }

    public function description(?string $description): static
    {
        $this->description = $description;

        return $this;
    }

    public function image(?string $image): static
    {
        $this->image = $image;

        return $this;
    }

    public function article(?CarbonInterface $published, ?CarbonInterface $updated = null): static
    {
        [$this->article, $this->published, $this->updated] = [true, $published, $updated];

        return $this;
    }

    public function isArticle(): bool
    {
        return $this->article;
    }

    public function publishedAt(): ?CarbonInterface
    {
        return $this->published;
    }

    public function updatedAt(): ?CarbonInterface
    {
        return $this->updated;
    }

    public function markdownUrl(): ?string
    {
        $route = request()->route();

        if ($route === null || (! $route->named('thoughts.show', 'drafts.show') && ! in_array(ProvideMarkdownResponse::class, $route->gatherMiddleware(), true))) {
            return null;
        }

        return MarkdownUrl::of(url()->current());
    }

    /** @return list<string> */
    public function jsonLd(): array
    {
        $person = url('/').'#person';

        $nodes = [
            [
                '@type' => 'Person',
                '@id' => $person,
                'name' => config('seo.name'),
                'url' => url('/'),
                'jobTitle' => config('seo.job_title'),
                'worksFor' => ['@type' => 'Organization', ...config('seo.employer')],
                'sameAs' => array_column(config('socials'), 'url'),
            ],
            ['@type' => 'WebSite', '@id' => url('/').'#website', 'name' => config('seo.name'), 'url' => url('/'), 'inLanguage' => 'en', 'author' => ['@id' => $person]],
        ];

        if ($this->article) {
            $nodes[] = array_filter([
                '@type' => 'BlogPosting',
                'headline' => $this->title ?? config('seo.name'),
                'description' => $this->summary(),
                'datePublished' => $this->published?->toAtomString(),
                'dateModified' => $this->updated?->toAtomString(),
                'url' => $this->canonical(),
                'image' => $this->imageUrl(),
                'inLanguage' => 'en',
                'author' => ['@id' => $person],
            ]);
        }

        // JSON_HEX_TAG escapes < and >, so no value closes the script it stands in.
        return array_map(fn (array $node): string => json_encode(['@context' => 'https://schema.org', ...$node], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_THROW_ON_ERROR), $nodes);
    }

    public function pageTitle(): string
    {
        return $this->title === null
            ? config('seo.home_title')
            : $this->title.' | '.config('seo.name');
    }

    /** `url()->current()` drops the home page's trailing slash. */
    public function canonical(): string
    {
        return request()->path() === '/' ? url('/').'/' : url()->current();
    }

    public function summary(): string
    {
        return $this->description ?? config('seo.description');
    }

    public function imageUrl(): string
    {
        return url($this->image ?? config('seo.og_image'));
    }
}
