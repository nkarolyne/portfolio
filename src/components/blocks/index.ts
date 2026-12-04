// Mapa passado ao <Content components={…}> em layouts/Case.astro: no .mdx os blocos funcionam sem import.
import Section from './Section.astro';
import Prose from './Prose.astro';
import Insight from './Insight.astro';
import FullImage from './FullImage.astro';
import ImageText from './ImageText.astro';
import Gallery from './Gallery.astro';
import Inverted from './Inverted.astro';
import BeforeAfter from './BeforeAfter.astro';
import Stats from './Stats.astro';
import Quote from './Quote.astro';
import ShowcaseA from './ShowcaseA.astro';
import ShowcaseB from './ShowcaseB.astro';
import Process from './Process.astro';
import Timeline from './Timeline.astro';
import Callouts from './Callouts.astro';
import Split from './Split.astro';
import Marginalia from './Marginalia.astro';

export const blocks = { Section, Prose, Insight, FullImage, ImageText, Gallery, Inverted, BeforeAfter, Stats, Quote, ShowcaseA, ShowcaseB, Process, Timeline, Callouts, Split, Marginalia };
