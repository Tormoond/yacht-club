import { onScrollToRentForm } from './scroll';
import { getTrip, getYacht, onTripChange, updateTrip, yachts } from './trip';

const selectRef = document.querySelector('.js-yacht-select');
const radioRefs = [...document.querySelectorAll('.js-yacht-radio')];

const isTooSmall = (yacht, guests) => Boolean(yacht?.maxGuests < guests);

const onYachtChange = event => updateTrip({ yacht: event.target.value });

selectRef?.addEventListener('change', onYachtChange);
radioRefs.forEach(ref => ref.addEventListener('change', onYachtChange));

// Buttons on the yacht cards
yachts.forEach(yacht => {
  const buttonRef = yacht.ref.querySelector('.js-choose-yacht');
  if (!buttonRef) return;
  const defaultText = buttonRef.textContent;

  buttonRef.addEventListener('click', () => {
    if (isTooSmall(yacht, getTrip().guests)) return;
    updateTrip({ yacht: yacht.id });
    onScrollToRentForm();
  });

  onTripChange(trip => {
    const isDisabled = isTooSmall(yacht, trip.guests);
    const isActive = trip.yacht === yacht.id;

    yacht.ref.classList.toggle('is-too-small', isDisabled);
    buttonRef.classList.toggle('is-disabled', isDisabled);
    buttonRef.classList.toggle('is-active', isActive);
    buttonRef.setAttribute('aria-disabled', String(isDisabled));
    buttonRef.setAttribute('aria-pressed', String(isActive));

    if (isDisabled) {
      buttonRef.textContent = `Too small for ${trip.guests} guests`;
    } else {
      buttonRef.textContent = isActive ? 'Chosen. Go to request' : defaultText;
    }
  });
});

onTripChange(trip => {
  const optionRefs = [...(selectRef?.options ?? []), ...radioRefs];
  optionRefs.forEach(ref => {
    ref.disabled = isTooSmall(getYacht(ref.value), trip.guests);
  });

  if (selectRef) selectRef.value = trip.yacht;
  radioRefs.forEach(ref => {
    ref.checked = ref.value === trip.yacht;
  });
});
