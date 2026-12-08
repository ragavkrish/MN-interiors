/**
 * GSAP setup, loaded lazily (dynamic import) so it never delays the first paint.
 * The two custom eases mirror the CSS motion tokens in index.css.
 */
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { Draggable } from 'gsap/Draggable';
import { Flip } from 'gsap/Flip';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase, Draggable, InertiaPlugin);

// --ease-out and --ease-drawer
CustomEase.create('mnOut', '0.23, 1, 0.32, 1');
CustomEase.create('mnDrawer', '0.32, 0.72, 0, 1');

export { gsap, Draggable, Flip, ScrollTrigger, SplitText };
