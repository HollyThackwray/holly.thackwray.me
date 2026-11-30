@inject('meta', 'App\Support\PageMeta')

{{-- Kept out of the markdown, which opens on the page's own heading. --}}
<title data-markdown-skip>{{ $meta->pageTitle() }}</title>
<meta name="description" content="{{ $meta->summary() }}" />
<link rel="canonical" href="{{ $meta->canonical() }}" />
@if ($markdown = $meta->markdownUrl())
    <link rel="alternate" type="text/markdown" href="{{ $markdown }}" />
@endif
<link rel="alternate" type="application/atom+xml" href="{{ url('/feed') }}" title="{{ config('feed.feeds.main.title') }}" />

<meta property="og:type" content="{{ $meta->isArticle() ? 'article' : 'website' }}" />
@if ($meta->isArticle() && $meta->publishedAt())
    <meta property="article:published_time" content="{{ $meta->publishedAt()->toAtomString() }}" />
@endif
@if ($meta->isArticle() && $meta->updatedAt())
    <meta property="article:modified_time" content="{{ $meta->updatedAt()->toAtomString() }}" />
@endif
<meta property="og:site_name" content="{{ config('seo.name') }}" />
<meta property="og:locale" content="en_NZ" />
<meta property="og:url" content="{{ $meta->canonical() }}" />
<meta property="og:title" content="{{ $meta->pageTitle() }}" />
<meta property="og:description" content="{{ $meta->summary() }}" />
<meta property="og:image" content="{{ $meta->imageUrl() }}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="{{ config('seo.twitter') }}" />
<meta name="twitter:title" content="{{ $meta->pageTitle() }}" />
<meta name="twitter:description" content="{{ $meta->summary() }}" />
<meta name="twitter:image" content="{{ $meta->imageUrl() }}" />

<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<meta name="theme-color" content="#f7f5f0" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#151513" media="(prefers-color-scheme: dark)" />

@foreach ($meta->jsonLd() as $node)
    <script type="application/ld+json">{!! $node !!}</script>
@endforeach
