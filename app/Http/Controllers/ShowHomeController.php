<?php

namespace App\Http\Controllers;

use App\Services\ContentParser;
use Illuminate\Contracts\View\View;

class ShowHomeController extends Controller
{
    public function __invoke(ContentParser $parser): View
    {
        return view('home', [
            'thoughts' => $parser->getThoughts()->take(5),
        ]);
    }
}
