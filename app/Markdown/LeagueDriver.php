<?php

namespace App\Markdown;

use League\HTMLToMarkdown\HtmlConverter;
use Spatie\MarkdownResponse\Drivers\LeagueDriver as BaseDriver;

/** The package's league driver with this site's link and heading converters. */
class LeagueDriver extends BaseDriver
{
    public function convert(string $html): string
    {
        $converter = new HtmlConverter($this->options);
        $converter->getEnvironment()->addConverter(new LinkConverter);
        $converter->getEnvironment()->addConverter(new HeadingConverter);

        return $converter->convert($html);
    }
}
