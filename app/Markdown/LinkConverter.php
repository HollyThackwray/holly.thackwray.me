<?php

namespace App\Markdown;

use League\HTMLToMarkdown\Converter\LinkConverter as BaseLinkConverter;
use League\HTMLToMarkdown\ElementInterface;

/**
 * League writes a link around blocks, as a list row's title and date, as one
 * link across blank lines, which no markdown reader takes for a link: its
 * first line is written as the link and the rest as plain lines under it. And
 * it writes a link whose text is its own address as an autolink, which the
 * package's RemoveHtmlTagsPostprocessor strips as a tag, address and all:
 * written as `[text](href)` it survives.
 */
final class LinkConverter extends BaseLinkConverter
{
    public function convert(ElementInterface $element): string
    {
        if (str_contains(trim($element->getValue()), "\n")) {
            $lines = array_values(array_filter(
                array_map(fn (string $line): string => preg_replace('/^#{1,6} /', '', trim($line)), explode("\n", trim($element->getValue()))),
                fn (string $line): bool => $line !== '' && ! preg_match('/^[=-]+$/', $line),
            ));

            return rtrim("\n\n[".$lines[0].']('.$element->getAttribute('href').")\n".implode("\n", array_slice($lines, 1)))."\n\n";
        }

        $markdown = parent::convert($element);

        if (! str_starts_with($markdown, '<')) {
            return $markdown;
        }

        return '['.trim($element->getValue(), "\t\n\r\0\x0B").']('.$element->getAttribute('href').')';
    }
}
