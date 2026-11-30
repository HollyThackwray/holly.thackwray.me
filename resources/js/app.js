import { drag } from './drag';
import { horizontal } from './horizontal';
import { light } from './light';
import { ripple } from './ripple';
import { type } from './type';
import { windows } from './windows';

horizontal(document.querySelector('[data-scroller]'));
light();
ripple(document.querySelector('[data-ripple]'));
drag();
windows();
type(document.querySelector('[data-type]'));
