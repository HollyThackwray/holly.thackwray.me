import { drag } from './drag';
import { hollsy } from './hollsy';
import { horizontal } from './horizontal';
import { light } from './light';
import { ripple } from './ripple';
import { steward } from './steward';
import { type } from './type';
import { windows } from './windows';

horizontal(document.querySelector('[data-scroller]'));
light();
ripple(document.querySelector('[data-ripple]'));
drag();
hollsy(document.querySelector('[data-hollsy]'));
steward(document.querySelector('[data-steward]'));
windows();
type(document.querySelector('[data-type]'));
