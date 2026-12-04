import { copy } from './copy';
import { dock } from './dock';
import { drag } from './drag';
import { guestbook } from './guestbook';
import { hollsy } from './hollsy';
import { horizontal } from './horizontal';
import { light } from './light';
import { menubar } from './menubar';
import { reader } from './reader';
import { ripple } from './ripple';
import { steward } from './steward';
import { subscribeForms } from './subscribe';
import { shell } from './terminal';
import { type } from './type';
import { windows } from './windows';

// A link off the site opens in a new tab, so the desk stays where it was. Set on click, so it covers links in windows fetched later too.
document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');

    if (link && /^https?:$/.test(link.protocol) && link.origin !== location.origin) {
        link.target = '_blank';
        link.rel = 'noopener';
    }
}, true);

horizontal(document.querySelector('[data-scroller]'));
light();
menubar(document.querySelector('[data-menubar]'));
dock(document.querySelector('[data-dock]'));
ripple(document.querySelector('[data-ripple]'));
drag();
hollsy(document.querySelector('[data-hollsy]'));
steward(document.querySelector('[data-steward]'));
windows();
guestbook(document.querySelector('[data-guestbook]'));
subscribeForms();
reader();
copy();

// The greeting types itself, then its prompt appears: the desk's own terminal.
const greeting = document.querySelector('[data-type]');
shell(greeting.closest('[data-shell]'));
type(greeting, {
    done: (caret) => {
        caret.remove();
        greeting.parentElement.querySelector('form').setAttribute('data-ready', '');
    },
});
