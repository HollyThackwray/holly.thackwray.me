<?php

namespace App\Markdown;

use League\HTMLToMarkdown\Converter\HeaderConverter;
use League\HTMLToMarkdown\ElementInterface;

/**
 * League writes a heading's line from its element untrimmed, so the space
 * Blade leaves around a heading's text reaches the markdown as `##  Heading `.
 */
final class HeadingConverter extends HeaderConverter
{
    public function convert(ElementInterface $element): string
    {
        $lines = explode("\n", parent::convert($element), 2);
        $lines[0] = preg_replace('/^(#{1,6} )?\s*(.*?)\s*$/', '$1$2', preg_replace('/\s+/', ' ', $lines[0]));

        return implode("\n", $lines);
    }
}
