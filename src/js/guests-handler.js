import { formatGuests } from './format';
import {
  getGuestsHint,
  getMaxGuests,
  getTrip,
  onTripChange,
  updateTrip,
} from './trip';

const guestsButtonRefs = document.querySelectorAll('.js-guests-button');
const guestsRefs = document.querySelectorAll('.js-trip-guests');
const hintRefs = document.querySelectorAll('.js-trip-hint');
const announcerRef = document.querySelector('.js-announcer');

const isAllowed = guests => guests >= 1 && guests <= getMaxGuests();

const onGuestsButtonClick = event => {
  const next = getTrip().guests + Number(event.currentTarget.dataset.step);
  if (isAllowed(next)) updateTrip({ guests: next });

  if (announcerRef) {
    const { guests } = getTrip();
    announcerRef.textContent = `${formatGuests(guests)}. ${getGuestsHint()}`;
  }
};

guestsButtonRefs.forEach(buttonRef =>
  buttonRef.addEventListener('click', onGuestsButtonClick)
);

onTripChange(({ guests }) => {
  guestsRefs.forEach(ref => {
    ref.textContent = guests;
  });
  hintRefs.forEach(ref => {
    ref.textContent = getGuestsHint();
  });
  // aria-disabled instead of disabled: the button keeps keyboard focus
  guestsButtonRefs.forEach(buttonRef => {
    const isDisabled = !isAllowed(guests + Number(buttonRef.dataset.step));
    buttonRef.classList.toggle('is-disabled', isDisabled);
    buttonRef.setAttribute('aria-disabled', String(isDisabled));
  });
});
