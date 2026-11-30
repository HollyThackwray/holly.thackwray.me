<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** A guestbook line for Holly to approve: the exact line to add, and where to add it. */
class GuestbookEntry extends Mailable
{
    public function __construct(public string $line, public string $name) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "Guestbook: {$this->name} left a line");
    }

    public function content(): Content
    {
        return new Content(text: 'mail.guestbook-entry');
    }
}
