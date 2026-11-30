<?php

namespace App\Markdown;

use Spatie\MarkdownResponse\Preprocessors\Preprocessor;

/**
 * A <template> is inert in the browser, but its children are still in the DOM,
 * so html-to-markdown walks them and the social card lands at the foot of every
 * page's markdown. Nothing in a template is for the reader.
 */
class RemoveTemplatesPreprocessor implements Preprocessor
{
    public function __invoke(string $html): string
    {
        return preg_replace('/<template\b[^>]*>.*?<\/template>/is', '', $html) ?? $html;
    }
}
