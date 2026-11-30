import type { ActionBarProps } from './ActionBar';
export const ID = 'TKC-003', NAME = 'ActionBar', VERSION = '0.9';
// 0.12 (3552): the primary says Next, then an arrow (0.7 to 0.11 named the destination); Back and Skip are 52 px pills with a 1.5 px ink-2 edge (A12).
export const STATES: Array<{ name: string; props: ActionBarProps }> = [
  { name: 'step 1 (Skip · Next →)', props: { back: false, to: 'Next' } },
  { name: 'steps 2–6 (Back · Skip · Next →)', props: { to: 'Next' } },
  { name: 'inside a multi-part step (Next →)', props: { to: 'Next' } },
  { name: 'step 7 (Complete Morning Walk)', props: { next: 'Complete Morning Walk' } },
  { name: 'last step, others still open (Still Open →)', props: { to: 'Still Open' } },
  { name: 'read ahead (Back · Next →)', props: { skip: false, to: 'Next' } },
  { name: 'name-night foot', props: { below: 'Complete Evening Walk' } },
  { name: 'completion foot (Amen)', props: { foot: 'completion', next: 'Amen', sub: 'Complete Day' } },
  { name: 'two-button foot', props: { foot: 'two', next: 'Go to Morning Walk', below: 'Back to Today' } },
  { name: 'Walk Complete foot (Back to Today)', props: { foot: 'completion', next: 'Back to Today' } },
  { name: '200% stacked (Next →)', props: { to: 'Next', stacked: true } },
  { name: '200% stacked (Complete Evening Walk)', props: { next: 'Complete Evening Walk', stacked: true } },
  { name: 'Next pressed', props: { to: 'Next', show: { which: 'next', state: 'pressed' } } },
  { name: 'Back focus', props: { to: 'Next', show: { which: 'back', state: 'focus' } } },
  { name: 'Skip focus', props: { to: 'Next', show: { which: 'skip', state: 'focus' } } },
];
