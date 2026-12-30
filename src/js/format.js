// Dates are plain YYYY-MM-DD strings, read as local days so that nothing
// shifts because of a timezone.
const toDate = isoDate => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export const toIsoDate = date =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');

export const formatDates = (start, end) => {
  const from = toDate(start);
  const to = toDate(end);
  const thisYear = new Date().getFullYear();
  const isThisYear = [from, to].every(date => date.getFullYear() === thisYear);

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: isThisYear ? undefined : 'numeric',
  }).formatRange(from, to);
};

export const formatStay = (start, end) => {
  const nights = Math.round((toDate(end) - toDate(start)) / 864e5);
  if (nights === 0) return 'Day trip';
  return nights === 1 ? '1 night' : `${nights} nights`;
};

export const formatGuests = guests =>
  guests === 1 ? '1 guest' : `${guests} guests`;
