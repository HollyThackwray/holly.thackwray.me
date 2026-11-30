<?php

namespace App\Providers;

use App\Markdown\LeagueDriver;
use App\Markdown\RewriteMarkdownUrls;
use App\Support\PageMeta;
use Illuminate\Support\ServiceProvider;
use Spatie\MarkdownResponse\Middleware\RewriteMarkdownUrls as BaseRewriteMarkdownUrls;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->scoped(PageMeta::class);

        // The package pushes its own onto the kernel, which builds it from the container.
        $this->app->bind(BaseRewriteMarkdownUrls::class, RewriteMarkdownUrls::class);

        $this->app->extend('markdown-response.driver.league', fn (): LeagueDriver => new LeagueDriver(config('markdown-response.driver_options.league.options', [])));
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
