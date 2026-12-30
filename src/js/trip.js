// One trip (yacht, dates, guests) shared by the hero planner, the yacht cards,
// the request form and the mobile dock.
const trip = { yacht: '', start: '', end: '', guests: 2 };
const listeners = [];

// The cards in partials/yachts.html are the only source of yacht data
export const yachts = [...document.querySelectorAll('.js-yacht')].map(ref => ({
  id: ref.dataset.yacht,
  name: ref.dataset.name,
  maxGuests: Number(ref.dataset.maxGuests),
  ref,
}));

const largestGroup = Math.max(1, ...yachts.map(({ maxGuests }) => maxGuests));

export const getTrip = () => ({ ...trip });
export const getYacht = id => yachts.find(yacht => yacht.id === id);
export const getMaxGuests = () =>
  getYacht(trip.yacht)?.maxGuests ?? largestGroup;

// Explains why the "+" button stopped working
export const getGuestsHint = () => {
  const limit = getMaxGuests();
  if (trip.guests < limit) return '';

  const yacht = getYacht(trip.yacht);
  if (!yacht) return `${limit} guests is the most our yachts take.`;

  const [bigger] = yachts
    .filter(({ maxGuests }) => maxGuests > limit)
    .sort((a, b) => a.maxGuests - b.maxGuests);
  const advice = bigger
    ? ` For ${bigger.maxGuests}, choose ${bigger.name}.`
    : '';
  return `${yacht.name} takes up to ${limit} guests.${advice}`;
};

export const updateTrip = changes => {
  Object.assign(trip, changes);
  listeners.forEach(listener => listener(getTrip()));
};

// Calls the listener right away and after every change
export const onTripChange = listener => {
  listeners.push(listener);
  listener(getTrip());
};
