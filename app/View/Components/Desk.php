<?php

namespace App\View\Components;

use App\Data\Thought;
use App\Services\ContentParser;
use Illuminate\Contracts\View\View;
use Illuminate\Support\Collection;
use Illuminate\View\Component;

/**
 * The home page's timeline, which every page sits on: a page other than home passes its
 * window as the slot, rendered open, and names it in $window.
 */
class Desk extends Component
{
    /** @var Collection<int, Thought> */
    public Collection $thoughts;

    /** The approved guestbook lines, newest first. @var list<array{name: string, line: string}> */
    public array $guestbook = [];

    /** A project with 'row' => 'below' starts a row of its own under the others. @var array<string, array{name: string, year?: string, row?: 'below', about: list<string>}> */
    public array $projects = [
        'glance' => [
            'name' => 'Glance',
            'about' => [
                'Glance lives in my menu bar. It holds my list for today, my to-dos across work and life, the emails that need a reply with one already suggested, meeting prep, and a <em>Dutch word of the day</em>.',
            ],
        ],
        'cue' => [
            'name' => 'Cue',
            'about' => [
                'Cue runs my public presence. My voice and press kit sit in one place, next to post ideas and drafts for each channel, a radar for press, and my weekly and monthly update emails.',
                'Nothing goes out without <em>my yes</em>.',
            ],
        ],
        'wire' => [
            'name' => 'Wire',
            'about' => [
                "Wire is Steddle's market stream, also in my menu bar: news on class actions, regulators, courts, funding, consumer bodies, breaches and recalls, each with a line on <em>why it matters</em> to <em>Steddle</em>.",
            ],
        ],
        'gympact' => [
            'name' => 'Gympact',
            'year' => '2021',
            'about' => [
                'A fitness app that connects you to your gym, your trainers and your friends, with competitions and leaderboards.',
                "I built it in Unity first because that's what I knew, then rebuilt it in Dart. I finished and published it, after nine months of perfecting it when I should have been putting it in front of people.",
            ],
        ],
        'bug-scape' => [
            'name' => 'Bug-Scape!',
            'year' => '2020',
            'about' => [
                'A lockdown game: run from the viruses, power up with face masks and hand sanitiser, and collect toilet paper as currency.',
                "It reached the top 20 of its App Store category within weeks, then dropped off as fast. What stuck: <em>shipping something real</em> matters, and people don't stay on something they don't enjoy using.",
            ],
        ],
        'year-wrapped' => [
            'name' => 'Year Wrapped',
            'row' => 'below',
            'about' => [
                'A skill that has any AI turn your year with it into a Spotify Wrapped: big numbers, your own words quoted back at you, a personality type and a <em>gentle roast</em>.',
                '<a class="link" href="/skills/year-wrapped">Make yours</a>',
            ],
        ],
    ];

    /** @param  'about'|'thoughts'|'thought'|'skill'|'low-moon'|'loose-limbs'|null  $window */
    public function __construct(ContentParser $parser, public ?string $window = null)
    {
        $this->thoughts = $parser->getThoughts()->take(3);

        preg_match_all('/^- ([^:\n]+): (.+)$/m', (string) @file_get_contents(resource_path('content/guestbook.md')), $entries, PREG_SET_ORDER);
        $this->guestbook = array_map(fn (array $entry): array => ['name' => trim($entry[1]), 'line' => trim($entry[2])], $entries);
    }

    public function render(): View
    {
        return view('components.desk');
    }
}
