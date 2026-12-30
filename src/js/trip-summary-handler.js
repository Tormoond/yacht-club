import { formatDates, formatGuests, formatStay } from './format';
import { getYacht, onTripChange } from './trip';

const yachtRefs = document.querySelectorAll('.js-trip-yacht');
const datesRefs = document.querySelectorAll('.js-trip-dates');
const stayRefs = document.querySelectorAll('.js-trip-stay');
const detailsRefs = document.querySelectorAll('.js-trip-details');
const photoRefs = document.querySelectorAll('.js-rent-photo');

onTripChange(({ yacht, start, end, guests }) => {
  const dates = start ? formatDates(start, end) : '';

  yachtRefs.forEach(ref => {
    ref.textContent = getYacht(yacht)?.name ?? ref.dataset.empty;
  });
  datesRefs.forEach(ref => {
    ref.textContent = dates || ref.dataset.empty;
  });
  stayRefs.forEach(ref => {
    ref.textContent = start ? formatStay(start, end) : 'Not set yet';
  });
  detailsRefs.forEach(ref => {
    ref.textContent = `${dates || 'Dates open'}, ${formatGuests(guests)}`;
  });
  photoRefs.forEach(ref => {
    ref.classList.toggle('is-active', ref.dataset.yacht === yacht);
  });
});
