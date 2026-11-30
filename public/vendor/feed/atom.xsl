<?xml version="1.0" encoding="UTF-8"?>
<!--
    What a browser shows at /feed: the feed explained in a sentence, and the thoughts in it.
    Feed readers ignore this. Safari and Firefox apply it; Chrome dropped XSLT and shows the raw feed. Referenced by spatie/laravel-feed's atom view.
-->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:atom="http://www.w3.org/2005/Atom">
    <xsl:output method="html" encoding="UTF-8" indent="yes" />

    <xsl:template match="/atom:feed">
        <html lang="en-NZ">
            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Feed | <xsl:value-of select="atom:title" /></title>
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
                <style>
                    :root { color-scheme: light dark; --paper: #f3eee3; --ink: #1c1a15; --navy: #233251; --muted: #58513f; --rule: #dfd7c5; }
                    @media (prefers-color-scheme: dark) { :root { --paper: #141414; --ink: #f3eee3; --navy: #b9c4de; --muted: #a3a3a3; --rule: #2e2e2e; } }
                    * { box-sizing: border-box; }
                    body { margin: 0; background: var(--paper); color: var(--ink); font: 16px/1.6 -apple-system, BlinkMacSystemFont, 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
                    main { max-width: 40rem; margin: 0 auto; padding: 4rem 1.5rem 6rem; }
                    h1, h2 { font-family: 'Fraunces', Georgia, serif; font-weight: 400; color: var(--navy); text-wrap: balance; }
                    h1 { margin: 0; font-size: 2.5rem; line-height: 1.05; }
                    .note { margin-top: 1.25rem; padding: 1rem 1.25rem; border-radius: 0.75rem; box-shadow: 0 0 0 1px var(--rule); color: var(--muted); text-wrap: pretty; }
                    .note strong { color: var(--ink); font-weight: 600; }
                    code { font: 0.875em 'JetBrains Mono', ui-monospace, monospace; color: var(--ink); }
                    ul { list-style: none; margin: 3rem 0 0; padding: 0; border-top: 1px solid var(--rule); }
                    li { padding: 1.25rem 0; border-bottom: 1px solid var(--rule); }
                    h2 { margin: 0; font-size: 1.375rem; line-height: 1.25; }
                    a { color: inherit; text-decoration-color: var(--rule); text-underline-offset: 0.2em; }
                    a:hover { text-decoration-color: currentColor; }
                    time { display: block; margin-top: 0.25rem; color: var(--muted); font-size: 0.875rem; }
                    p { margin: 0.5rem 0 0; color: var(--muted); text-wrap: pretty; }
                    .back { display: inline-block; margin-bottom: 2.5rem; color: var(--muted); font-size: 0.875rem; }
                </style>
            </head>
            <body>
                <main>
                    <a class="back" href="/">Back to the site</a>
                    <h1>Holly's feed</h1>
                    <div class="note">
                        <strong>This is a feed.</strong> Copy this page's address, <code><xsl:value-of select="atom:link[@rel='self']/@href" /></code>, into a feed reader such as Feedly, NetNewsWire or Reeder, and every new thought shows up there as it goes up. No email, no account with me.
                    </div>
                    <ul>
                        <xsl:for-each select="atom:entry">
                            <li>
                                <h2><a href="{atom:link/@href}"><xsl:value-of select="atom:title" /></a></h2>
                                <time><xsl:value-of select="substring(atom:updated, 1, 10)" /></time>
                                <p><xsl:value-of select="atom:summary" /></p>
                            </li>
                        </xsl:for-each>
                    </ul>
                </main>
            </body>
        </html>
    </xsl:template>
</xsl:stylesheet>
