import { dock } from './dock';
import { drag } from './drag';
import { hollsy } from './hollsy';
import { horizontal } from './horizontal';
import { light } from './light';
import { reader } from './reader';
import { ripple } from './ripple';
import { steward } from './steward';
import { shell } from './terminal';
import { type } from './type';
import { windows } from './windows';

horizontal(document.querySelector('[data-scroller]'));
light();
dock(document.querySelector('[data-dock]'));
ripple(document.querySelector('[data-ripple]'));
drag();
hollsy(document.querySelector('[data-hollsy]'));
steward(document.querySelector('[data-steward]'));
windows();
reader();

// The greeting types itself, then its prompt appears: the desk's own terminal.
const greeting = document.querySelector('[data-type]');
shell(greeting.closest('[data-shell]'));
type(greeting, {
    done: (caret) => {
        caret.remove();
        greeting.parentElement.querySelector('form').setAttribute('data-ready', '');
    },
});
