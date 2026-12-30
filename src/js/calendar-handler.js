import 'cally';
import { formatDates, formatStay, toIsoDate } from './format';
import { tabletQuery } from './media-queries';
import { lockScroll, unlockScroll } from './scroll';
import { getTrip, updateTrip } from './trip';

const MONTHS_AHEAD = 18;
const SCREEN_GAP = 12;

const calendarRef = document.querySelector('.js-calendar');
const rangeRef = document.querySelector('.js-calendar-range');
const summaryRef = document.querySelector('.js-calendar-summary');
const saveRef = document.querySelector('.js-calendar-save');
const clearRef = document.querySelector('.js-calendar-clear');
const closeRef = document.querySelector('.js-calendar-close');
const openRefs = document.querySelectorAll('.js-open-calendar');

// Dates being picked; they reach the trip only after "Save dates"
let draft = { start: '', end: '' };
let openerRef = null;

const isHalfPicked = () => Boolean(draft.start && !draft.end);

const getSummary = ({ start, end }) => {
  if (!start) return 'Pick the day you board';
  if (!end) return 'Now pick the day you leave';
  return `${formatDates(start, end)}, ${formatStay(start, end).toLowerCase()}`;
};

const setDraft = (start = '', end = '') => {
  draft = { start, end };
  summaryRef.textContent = getSummary(draft);
  saveRef.classList.toggle('is-disabled', isHalfPicked());
  saveRef.setAttribute('aria-disabled', String(isHalfPicked()));
};

const setMonths = () => {
  rangeRef.months = tabletQuery.matches ? 2 : 1;
};

// Tablet and desktop: next to the field, above it when there is no room below
const placeCalendar = () => {
  if (!tabletQuery.matches || !openerRef) {
    calendarRef.style.left = '';
    calendarRef.style.top = '';
    return;
  }

  const field = openerRef.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = calendarRef;
  const clamp = (value, max) =>
    Math.max(SCREEN_GAP, Math.min(value, max - SCREEN_GAP));

  const below = field.bottom + 10;
  const isRoomBelow = below + height <= window.innerHeight - SCREEN_GAP;
  const top = isRoomBelow ? below : field.top - height - 10;
  const maxLeft = document.documentElement.clientWidth - width;

  calendarRef.style.left = `${clamp(field.left, maxLeft)}px`;
  calendarRef.style.top = `${clamp(top, window.innerHeight - height)}px`;
};

const openCalendar = event => {
  const { start, end } = getTrip();
  const today = new Date();
  openerRef = event.currentTarget;

  setMonths();
  rangeRef.min = toIsoDate(today);
  rangeRef.max = toIsoDate(
    new Date(today.getFullYear(), today.getMonth() + MONTHS_AHEAD, 0)
  );
  rangeRef.tentative = '';
  rangeRef.value = start ? `${start}/${end}` : '';
  rangeRef.focusedDate = start || toIsoDate(today);
  setDraft(start, end);

  calendarRef.showModal();
  placeCalendar();
  lockScroll();

  // The web component renders on the next frame
  requestAnimationFrame(() => {
    placeCalendar();
    rangeRef.focus({ target: 'day' });
  });
};

const saveDates = () => {
  if (isHalfPicked()) return;
  updateTrip(draft);
  calendarRef.close();
};

const clearDates = () => {
  rangeRef.tentative = '';
  rangeRef.value = '';
  setDraft();
};

if (calendarRef && rangeRef && summaryRef && saveRef) {
  openRefs.forEach(ref => ref.addEventListener('click', openCalendar));
  saveRef.addEventListener('click', saveDates);
  clearRef?.addEventListener('click', clearDates);
  closeRef?.addEventListener('click', () => calendarRef.close());

  rangeRef.addEventListener('rangestart', event => setDraft(event.detail));
  rangeRef.addEventListener('change', () =>
    setDraft(...rangeRef.value.split('/'))
  );

  // A click on the backdrop lands on the dialog itself
  calendarRef.addEventListener('click', event => {
    if (event.target === calendarRef) calendarRef.close();
  });
  calendarRef.addEventListener('close', unlockScroll);

  tabletQuery.addEventListener('change', setMonths);
  window.addEventListener('resize', () => {
    if (calendarRef.open) placeCalendar();
  });
}
