# holly.thackwray.me

The personal site of Holly Thackwray. Laravel 13 and Blade, with no database: every page is rendered from markdown on disk.

## Content

```
resources/content/thoughts/   # Published posts
drafts/                       # Unpublished posts, served at /drafts locally
```

A thought is published once its `published_at` date has passed. Every page also answers in markdown at its `.md` address, and the sitemap, `llms.txt`, `llms-full.txt` and the feed are rendered from the same content on request.

## Commands

```
npm run build                 # Builds the front-end assets
vendor/bin/pest               # Runs the tests
```

The social card, `public/og-image.png`, is a 1200x630 screenshot of the local `/og` page. Re-take it after changing that page.

Posts are written with the `writing` skill. The rules for this site's content are in `.claude/rules/content.md`.
