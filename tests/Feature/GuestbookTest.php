<?php

use App\Mail\GuestbookEntry;
use Illuminate\Support\Facades\Mail;

beforeEach(fn () => config(['features.guestbook' => true]));

test('with the flag off the guestbook is not on the site and takes no lines', function () {
    config(['features.guestbook' => false]);
    Mail::fake();

    $this->get('/')->assertOk()->assertDontSee('Leave a line');
    $this->postJson('/guestbook', ['line' => 'Hi'])->assertNotFound();

    Mail::assertNothingSent();
});

test('a signed line goes to Holly to approve and does not show on the site', function () {
    Mail::fake();

    $this->postJson('/guestbook', ['line' => "Lovely   site,\nHolly.", 'name' => 'Mischa'])->assertOk();

    Mail::assertSent(GuestbookEntry::class, function (GuestbookEntry $mail) {
        return $mail->hasTo('holly@steddle.com')
            && $mail->line === 'Lovely site, Holly.'
            && str_contains($mail->render(), '- Mischa: Lovely site, Holly.');
    });

    $this->get('/')->assertDontSee('Lovely site, Holly.');
});

test('a bot that fills the hidden field is thanked and Holly hears nothing', function () {
    Mail::fake();

    $this->postJson('/guestbook', ['line' => 'Cheap pills', 'website' => 'https://spam.example'])->assertOk();

    Mail::assertNothingSent();
});

test('a name with a colon is refused, since it would break the guestbook file', function () {
    Mail::fake();

    $this->postJson('/guestbook', ['line' => 'Hi', 'name' => 'Re: hi'])->assertUnprocessable();

    Mail::assertNothingSent();
});
