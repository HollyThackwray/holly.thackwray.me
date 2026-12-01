@props(['id'])

{{-- The newsletter signup, in the Subscribe menu and the Contact panel. It posts straight to Buttondown, which keeps the list and confirms each address by email; a new tab, as Buttondown may ask for a CAPTCHA there, so the desk stays where it was. --}}
<form method="post" action="https://buttondown.com/api/emails/embed-subscribe/thackwray" target="_blank" {{ $attributes->class('subscribe') }} data-markdown-skip data-subscribe>
    <input type="hidden" name="embed" value="1">
    <label class="sr-only" for="{{ $id }}">Your email</label>
    <div class="subscribe-row">
        <input id="{{ $id }}" name="email" type="email" maxlength="254" required placeholder="you@example.com" autocomplete="email">
        <button type="submit">Subscribe</button>
    </div>
    <p class="subscribe-note" aria-live="polite" data-subscribe-note>An email when I post something new. Unsubscribe in one click.</p>
</form>
