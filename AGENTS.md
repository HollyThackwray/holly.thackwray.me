# holly.thackwray.me

Holly Thackwray's personal site: posts (thoughts), an About page and a press section. Laravel 13, Blade, Tailwind 4, no database: every page renders from markdown on disk, parsed by `App\Services\ContentParser` into `App\Data\Thought`.

## Writing

Writing for this site goes through the `writing` skill's personal mode. `.claude/rules/content.md` holds the frontmatter, the publishing steps and the legal care, and loads when you work in `resources/content/` or `drafts/`. Holly's facts live outside the repo, where `~/.claude/writing-context.md` points; copy about her starts from her press kit, the Cue `press` doc.

## Content

```
resources/content/thoughts/   # Published posts; a future published_at schedules one
drafts/                       # Unpublished posts, served at /drafts locally
```

## Design

The reader is press and people in collective redress, deciding whether Holly is a source worth calling. The home page is horizontal from 64rem up, scrolled like a timeline: the page scrolls vertically as usual and `resources/js/horizontal.js` moves the track sideways by the same distance, so wheel, trackpad, keyboard and anchor links keep working; below 64rem the panels stack. A panel is at rest when it's centred, a macOS menu bar along the top (`resources/js/menubar.js`) has a Subscribe menu (sign up for the newsletter, copy the feed link, add it to Feedly, or follow on LinkedIn and X; `public/vendor/feed/atom.xsl` styles the feed for browsers that still run XSLT) Glance, Cue and Wire as menu bar apps whose panels demo each with made-up data (`<x-menubar-apps>`; Wire's companies stay fictional for legal care), and the time where Holly is, from `seo.location`, with whether she's likely awake; the timeline along the bottom is a macOS Dock with an app per panel (`resources/js/dock.js`): icons swell under the pointer. A reload starts at the beginning or at the panel the address names. Sideways swipes and the left and right arrows move it too, and the page never bounces vertically at the ends. Photos and panels with `data-float` drift at their own depth as the track moves. `resources/js/light.js` makes the pointer a light that every `data-cast` element throws its shadow away from, `resources/js/ripple.js` runs a water surface the cursor disturbs, drawn behind the content, and `resources/js/drag.js` lets a mouse pull any `data-drag` element against growing resistance before it wobbles back; a project folder (`data-drag="detach"`) comes unstuck when pulled hard enough and stays wherever it's dropped. The greeting types itself out in JetBrains Mono like a terminal (`resources/js/type.js`) and then is one: its prompt takes the same commands as a page window's, plus `cd` to a panel and `open` for a project; it suggests `hollsy dance` in grey, as zsh does, and an empty Enter runs it, and its lines grow upward without moving the page, and each project folder opens a window about the project, grown out of the folder (`resources/js/windows.js`); the projects live in the `Desk` component. The bio is a README window tucked behind the first photo as a tab: it zooms open as the page arrives, unless the address names a panel other than `#intro` (moving along the desk never writes one), and any click or scroll shrinks it back into the tab. Every other page opens as a window on the same desk (`<x-desk>` in `app/View/Components/Desk.php`, `<x-window>`): a thought as a tall document window titled like `~/thoughts/{slug}.md`, `/thoughts` as a Notes-style window with the list on the left and the open thought on the right, and `/about` as the README grown in place. The server renders that window open over the desk, so each address works on its own and reads as a plain article without JavaScript; with it, `windows.js` opens a page window from its link by fetching the page, puts its address in the bar, and closing goes back. Every window's traffic lights work: red closes, yellow minimises it into the Dock past a divider, where a click (or its folder or link) brings it back, and a page window gives up its address meanwhile; green zooms it a step bigger, text and all, up to 1.6x and then back, and Hollsy has a line about eyesight. Page windows are terminals too (`resources/js/terminal.js`): each types its `cat` or `ls` command before the content shows, and a prompt along the bottom takes `help`, `ls`, `cat`, `cd` and `exit`; up and down arrows walk the Notes list. Every thought has Easy read (`resources/js/reader.js`, also the `read` command): one word at a time in the middle of the window, its focal letter in red on a fixed point, longer on names, long words and punctuation, with the speed (150 to 700 wpm) remembered. Steward, Steddle's mascot, stands beside the childhood photo (`resources/js/steward.js`; his rig and idles, ported from Steddle's own studio, are in `resources/js/stone.js`): he plays an idle every few seconds at rest, and a poke startles him, makes him cheeky or gets a trick with his cap. Hollsy, a 16 by 16 pixel Holly in a straw hat who plays the same idles, lives on the desk (`resources/js/hollsy.js`): she perches on the ink of the `data-perch` headings (and lets go into the water while the page slides, catching up once it's still), hops letter to letter, swims in the water along the bottom and splashes it, can be grabbed and thrown, and falls asleep when left alone. She's a small game too: H hands her the keyboard (A and D walk, space jumps twice, S dives, F fishes a thought out of the water), clicking a letter sends her there, the folders are platforms, a throw scores its distance, shaking her leaves her seeing stars, eight fast pokes swap hats with Steward, she reads along in a page window's title bar, the prompt takes `hollsy` (`hollsy go away` walks her off until a reload), and the Konami code turns the desk 8-bit. Her lines live in `resources/js/hollsy-lines.js`, in Holly's voice and only true. On a phone a page window is a full-screen sheet. The Contact panel has a guestbook behind `config('features.guestbook')` (`FEATURE_GUESTBOOK`, off until production can send mail; `SignGuestbookController`): a signed line is emailed to Holly with the exact line to add, nothing is stored, and only lines she adds to `resources/content/guestbook.md` show, which Hollsy reads out now and then; a hidden field and a limit of three per ten minutes keep bots out. The newsletter, Postcards from Holly, is on Buttondown (buttondown.com/thackwray): the signup (`<x-subscribe>`, in the Subscribe menu, the Contact panel and the `subscribe` command) posts straight to Buttondown's public embed endpoint in a new tab, so the site stores nothing and needs no key, and Buttondown confirms each address by email, keeps the list and sends. Reduced motion stops all of it.

Fraunces for headings and Inter for text, both self-hosted through the Vite fonts plugin; Fraunces is the variable font in `resources/fonts/`, so its optical size follows the font size. The palette is Holly's cream and navy: bone #F3EEE3, ink #1C1A15, navy #233251, secondary #58513F and hairline #DFD7C5, with a neutral grain that leaves the bone as bone. Dark mode is a neutral near-black with bone text, never a brown. The folders are iOS blue. The tokens in `resources/css/app.css` follow the system's light or dark setting.

## For search and agents

Every page also answers in markdown, at its `.md` address (`/index.md` for home) or to `Accept: text/markdown`; a thought answers with its own file. The sitemap, `llms.txt`, `llms-full.txt` and the Atom feed at `/feed` render per request from the same content. `App\Support\PageMeta` writes the head: meta, Open Graph and JSON-LD. The social card is `public/og-image.png`, a 1200x630 screenshot of the local `/og` page; a post with an `image` uses that instead.

===

<laravel-boost-guidelines>
=== foundation rules ===

# Laravel Boost Guidelines

## Foundational Context

This application is a Laravel application running on PHP 8.5. Always use the APIs that match the installed major version of each package — do not assume a version.

Before relying on a package's API, confirm its installed version:
- PHP packages: run `composer show --direct` to list direct dependencies with versions, or `composer show <vendor/package>` for a single package.
- JS packages: check `package.json` for the installed versions.

## Skills Activation

This project has domain-specific skills available in `**/skills/**`. You MUST activate the relevant skill whenever you work in that domain—don't wait until you're stuck.

## Conventions

- You must follow all existing code conventions used in this application. When creating or editing a file, check sibling files for the correct structure, approach, and naming.
- Use descriptive names for variables and methods. For example, `isRegisteredForDiscounts`, not `discount()`.
- Check for existing components to reuse before writing a new one.

## Verification Scripts

- Do not create verification scripts or tinker when tests cover that functionality and prove they work. Unit and feature tests are more important.

## Application Structure & Architecture

- Stick to existing directory structure; don't create new base folders without approval.
- Do not change the application's dependencies without approval.

## Frontend Bundling

- If a frontend change doesn't show in the UI or you get a "Unable to locate file in Vite manifest" error, run `npm run build` or ask the user to run `npm run dev` or `composer run dev`.

## Documentation Files

- You must only create documentation files if explicitly requested by the user.

=== boost rules ===

# Laravel Boost

## Tools

- Laravel Boost is an MCP server with tools designed specifically for this application. Prefer Boost tools over manual alternatives like shell commands or file reads.
- Use `database-query` to run read-only queries against the database instead of writing raw SQL in tinker.
- Use `database-schema` to inspect table structure before writing migrations or models.
- Use `get-absolute-url` to resolve the correct scheme, domain, and port for project URLs. Always use this before sharing a URL with the user.
- Use `browser-logs` to read browser logs, errors, and exceptions. Only recent logs are useful, ignore old entries.

## Searching Documentation (IMPORTANT)

- Use `search-docs` before changes that depend on Laravel ecosystem APIs, behavior, configuration, or version-specific syntax. Skip it for copy-only edits and other changes where package documentation is irrelevant. Reuse sufficient results already in context instead of searching again.
- Pass a `packages` array to scope results when you know which packages are relevant.
- Use multiple broad, topic-based queries: `['rate limiting', 'routing rate limiting', 'routing']`. Expect the most relevant results first.
- Do not add package names to queries because package info is already shared. Use `test resource table`, not `filament 4 test resource table`.

### Search Syntax

1. Use words for auto-stemmed AND logic: `rate limit` matches both "rate" AND "limit".
2. Use `"quoted phrases"` for exact position matching: `"infinite scroll"` requires adjacent words in order.
3. Combine words and phrases for mixed queries: `middleware "rate limit"`.
4. Use multiple queries for OR logic: `queries=["authentication", "middleware"]`.

## Project Rules

- This project contains committed, area-grouped rules in `.ai/rules` when that directory exists, including path-scoped framework guidelines under `.ai/rules/boost`. Before you enter plan mode or create/edit any file, you MUST first: open @.ai/rules/index.md (it maps file globs to rule files), read every rule file whose globs cover the path(s) in scope, and run `grep -rin 'keyword' .ai/rules` to catch what a path match alone misses. Do not write code until you have read and are following every matching rule. If `.ai/rules` does not exist, continue without it.

## Artisan

- Run Artisan commands directly via the command line (e.g., `php artisan route:list`). Use `php artisan list` to discover available commands and `php artisan [command] --help` to check parameters.
- Inspect routes with `php artisan route:list`. Filter with: `--method=GET`, `--name=users`, `--path=api`, `--except-vendor`, `--only-vendor`.
- Read configuration values using dot notation: `php artisan config:show app.name`, `php artisan config:show database.default`. Or read config files directly from the `config/` directory.

## Tinker

- Execute PHP in app context for debugging and testing code. Do not create models without user approval, prefer tests with factories instead. Prefer existing Artisan commands over custom tinker code.
- Always use single quotes to prevent shell expansion: `php artisan tinker --execute 'Your::code();'`
  - Double quotes for PHP strings inside: `php artisan tinker --execute 'User::where("active", true)->count();'`

=== php rules ===

# PHP

- Always use curly braces for control structures, even for single-line bodies.
- Use PHP 8 constructor property promotion: `public function __construct(public GitHub $github) { }`. Do not leave empty zero-parameter `__construct()` methods unless the constructor is private.
- Use explicit return type declarations and type hints for all method parameters: `function isAccessible(User $user, ?string $path = null): bool`
- Use TitleCase for Enum keys: `FavoritePerson`, `BestLake`, `Monthly`.
- Prefer PHPDoc blocks over inline comments. Only add inline comments for exceptionally complex logic.
- Use array shape type definitions in PHPDoc blocks.

=== deployments rules ===

# Deployment

- Laravel can be deployed using [Laravel Cloud](https://cloud.laravel.com/), which is the fastest way to deploy and scale production Laravel applications.
- Activate the `deploying-to-cloud` skill whenever deploying to Laravel Cloud, configuring Cloud environments or resources, using the Cloud CLI, or troubleshooting Cloud deployments.

=== laravel/core rules ===

# Do Things the Laravel Way

- Use `php artisan make:` commands to create new files (i.e. migrations, controllers, models, etc.). You can list available Artisan commands using `php artisan list` and check their parameters with `php artisan [command] --help`.
- If you're creating a generic PHP class, use `php artisan make:class`.
- Pass `--no-interaction` to all Artisan commands to ensure they work without user input. You should also pass the correct `--options` to ensure correct behavior.

### Model Creation

- When creating new models, create useful factories and seeders for them too. Ask the user if they need any other things, using `php artisan make:model --help` to check the available options.

## APIs & Eloquent Resources

- For APIs, default to using Eloquent API Resources and API versioning unless existing API routes do not, then you should follow existing application convention.

## URL Generation

- When generating links to other pages, prefer named routes and the `route()` function.

## Testing

- When creating models for tests, use the factories for the models. Check if the factory has custom states that can be used before manually setting up the model.
- Faker: Use methods such as `$this->faker->word()` or `fake()->randomDigit()`. Follow existing conventions whether to use `$this->faker` or `fake()`.
- When creating tests, make use of `php artisan make:test [options] {name}` to create a feature test, and pass `--unit` to create a unit test. Most tests should be feature tests.

=== pint/core rules ===

# Laravel Pint Code Formatter

- If you have modified any PHP files, you must run `vendor/bin/pint --dirty --format agent` before finalizing changes to ensure your code matches the project's expected style.
- Do not run `vendor/bin/pint --test --format agent`, simply run `vendor/bin/pint --format agent` to fix any formatting issues.

=== pest/core rules ===

# Pest

- This project uses Pest. Create tests with `php artisan make:test --pest {name}`.
- Do not include the test suite directory in `{name}`. Use `SomeFeatureTest`, not `Feature/SomeFeatureTest`.
- Read the `testing-best-practices` skill for guidance on coverage, naming, structure, dependency isolation, and review.
- Do not delete tests or test files without approval. They are part of the application.

## Running Tests

- Run the narrowest set of tests that covers the change. Pass a file path or `--filter=testName` to `php artisan test --compact`.
- Rerun a test after each change to it.
- Run `vendor/bin/pest` to call the test runner directly. It accepts the same file path and `--filter=testName` arguments.

</laravel-boost-guidelines>
