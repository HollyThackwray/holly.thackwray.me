<?php

namespace App\Http\Controllers;

use App\Services\ContentParser;
use Illuminate\Contracts\View\View;

class ShowHomeController extends Controller
{
    public function __invoke(ContentParser $parser): View
    {
        return view('home', [
            'thoughts' => $parser->getThoughts()->take(3),
            'projects' => [
                'glance' => [
                    'name' => 'Glance',
                    'about' => [
                        'Glance lives in my menu bar. It holds my list for today, my to-dos across work and life, the emails that need a reply with one already suggested, meeting prep, and a Dutch word of the day.',
                    ],
                ],
                'cue' => [
                    'name' => 'Cue',
                    'about' => [
                        'Cue runs my public presence. My voice and press kit sit in one place, next to post ideas and drafts for each channel, a radar for press, and my weekly and monthly update emails.',
                        'Nothing goes out without my yes.',
                    ],
                ],
                'wire' => [
                    'name' => 'Wire',
                    'about' => [
                        "Wire is Steddle's market stream, also in my menu bar: news on class actions, regulators, courts, funding, consumer bodies, breaches and recalls, each with a line on why it matters to Steddle.",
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
                        "It reached the top 20 of its App Store category within weeks, then dropped off as fast. What stuck: shipping something real matters, and people don't stay on something they don't enjoy using.",
                    ],
                ],
            ],
        ]);
    }
}
