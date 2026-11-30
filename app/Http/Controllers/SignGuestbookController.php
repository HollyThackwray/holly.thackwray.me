<?php

namespace App\Http\Controllers;

use App\Mail\GuestbookEntry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

/**
 * A visitor signs the guestbook. Nothing is stored: the line goes to Holly by email, and only the
 * lines she approves go up, added to resources/content/guestbook.md.
 */
class SignGuestbookController extends Controller
{
    public function __invoke(Request $request): JsonResponse|RedirectResponse
    {
        abort_unless(config('features.guestbook'), 404);

        $validated = $request->validate([
            'line' => ['required', 'string', 'max:140'],
            'name' => ['nullable', 'string', 'max:40', 'not_regex:/[:\r\n]/'],
        ]);

        // A filled honeypot is a bot: it gets the same thanks, and Holly gets nothing.
        if (blank($request->input('website'))) {
            Mail::to(config('seo.email'))->send(new GuestbookEntry(
                Str::squish($validated['line']),
                Str::squish($validated['name'] ?? '') ?: 'Anonymous',
            ));
        }

        return $request->expectsJson()
            ? response()->json(['signed' => true])
            : redirect()->to(route('home').'#contact')->with('signed', true);
    }
}
