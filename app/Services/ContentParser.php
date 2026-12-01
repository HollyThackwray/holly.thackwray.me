<?php

namespace App\Services;

use App\Data\Thought;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Spatie\YamlFrontMatter\YamlFrontMatter;
use SplFileInfo;

class ContentParser
{
    public function __construct(
        protected ?string $thoughtsPath = null,
        protected ?string $draftsPath = null,
    ) {
        $this->thoughtsPath ??= resource_path('content/thoughts');
        $this->draftsPath ??= base_path('drafts');
    }

    /** @return Collection<int, Thought> */
    public function getThoughts(): Collection
    {
        return $this->allThoughts()
            ->filter(fn (Thought $thought) => $thought->isPublished())
            ->sortByDesc(fn (Thought $thought) => $thought->publishedAt)
            ->values();
    }

    /** @return Collection<int, Thought> */
    public function getScheduledThoughts(): Collection
    {
        return $this->allThoughts()
            ->filter(fn (Thought $thought) => $thought->isScheduled())
            ->sortBy(fn (Thought $thought) => $thought->publishedAt)
            ->values();
    }

    /** A scheduled thought opens locally, so it can be read before its date. */
    public function getThought(string $slug): ?Thought
    {
        $thoughts = app()->environment('local')
            ? $this->getThoughts()->concat($this->getScheduledThoughts())
            : $this->getThoughts();

        return $thoughts->first(fn (Thought $thought) => $thought->slug === $slug);
    }

    /** @return Collection<int, Thought> */
    public function getDrafts(): Collection
    {
        return $this->parse($this->draftsPath)->sortBy('title')->values();
    }

    public function getDraft(string $slug): ?Thought
    {
        return $this->getDrafts()->first(fn (Thought $thought) => $thought->slug === $slug);
    }

    /** @return Collection<int, Thought> */
    public static function getFeedThoughts(): Collection
    {
        return app(self::class)->getThoughts();
    }

    /**
     * Cached under the posts' paths and modification times, so a deploy (a new release folder) or an
     * edit shows at once instead of after the cache expires.
     *
     * @return Collection<int, Thought>
     */
    protected function allThoughts(): Collection
    {
        $parse = fn (): Collection => $this->parse($this->thoughtsPath);

        if (app()->environment('local')) {
            return $parse();
        }

        $version = md5(implode('|', array_map(fn (string $file): string => $file.File::lastModified($file), File::glob("{$this->thoughtsPath}/*.md"))));

        return Cache::remember("content.thoughts.{$version}", 3600, $parse);
    }

    /** @return Collection<int, Thought> */
    protected function parse(string $path): Collection
    {
        if (! File::isDirectory($path)) {
            return collect();
        }

        return collect(File::files($path))
            ->filter(fn (SplFileInfo $file) => $file->getExtension() === 'md')
            ->map(function (SplFileInfo $file): Thought {
                $parsed = YamlFrontMatter::parseFile($file->getPathname());
                $data = $parsed->matter();

                return new Thought(
                    title: $data['title'] ?? '',
                    slug: $data['slug'] ?? $file->getBasename('.md'),
                    description: $data['description'] ?? '',
                    image: $data['image'] ?? null,
                    categories: $data['categories'] ?? [],
                    publishedAt: isset($data['published_at']) ? Carbon::parse($data['published_at']) : null,
                    meta: $data['meta'] ?? [],
                    content: $parsed->body(),
                    updatedAt: isset($data['updated_at']) ? Carbon::parse($data['updated_at']) : null,
                );
            })
            ->values();
    }
}
