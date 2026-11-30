<?php

/**
 * Unfinished work ships behind a flag, off until it's ready.
 */
return [
    // Needs production mail (MAIL_MAILER and a from-address) before it's turned on.
    'guestbook' => (bool) env('FEATURE_GUESTBOOK', false),
];
