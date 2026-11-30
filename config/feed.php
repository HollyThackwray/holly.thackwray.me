<?php

use App\Services\ContentParser;

return [
    'feeds' => [
        'main' => [
            'items' => [ContentParser::class, 'getFeedThoughts'],
            'url' => '/feed',
            'title' => 'Holly Thackwray',
            'description' => 'Holly Thackwray on collective redress: how a case gets found, how it gets proven, and building Steddle.',
            'language' => 'en',
            'image' => '',
            'format' => 'atom',
            'view' => 'feed::atom',
            'type' => '',
            'contentType' => '',
        ],
    ],
];
