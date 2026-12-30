import { gsap, ScrollTrigger } from './gsap';
import { isReducedMotion } from './media-queries';
import { getTrip, getYacht, updateTrip } from './trip';

const contentRef = document.querySelector('.js-rent-content');
const formRef = document.querySelector('.js-rent-form');
const inputRefs = [...document.querySelectorAll('.js-rent-input')];
const submitRef = document.querySelector('.js-rent-submit');
const failRef = document.querySelector('.js-rent-fail');
const successRef = document.querySelector('.js-rent-success');
const successNameRef = document.querySelector('.js-rent-success-name');
const successTextRef = document.querySelector('.js-rent-success-text');
const resetRef = document.querySelector('.js-rent-reset');

const PREVIEW_TEXT =
  'This is a preview: the form isn’t connected yet, so your request wasn’t sent.';

const rules = {
  name: value =>
    value.trim().length >= 2 ? '' : 'Please enter your full name.',
  email: value =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
      ? ''
      : 'Please enter a valid email address.',
  phone: value =>
    !value.trim() || /^[+()\d\s-]{6,}$/.test(value.trim())
      ? ''
      : 'Please use digits, spaces, + or -.',
};

const getFieldRef = inputRef => inputRef.closest('.js-field');

const validateInput = inputRef => {
  const message = rules[inputRef.name]?.(inputRef.value) ?? '';
  const fieldRef = getFieldRef(inputRef);
  const errorRef = fieldRef.querySelector('.js-field-error');

  fieldRef.classList.toggle('is-invalid', Boolean(message));
  inputRef.setAttribute('aria-invalid', String(Boolean(message)));
  errorRef.textContent = message;
  if (message) {
    inputRef.setAttribute('aria-describedby', errorRef.id);
  } else {
    inputRef.removeAttribute('aria-describedby');
  }
  return !message;
};

const getRequest = () => {
  const { yacht, start, end, guests } = getTrip();
  const { name, email, phone, comment } = formRef.elements;

  return {
    yacht: getYacht(yacht)?.name ?? 'Help me choose',
    start,
    end,
    guests,
    name: name.value.trim(),
    email: email.value.trim(),
    phone: phone.value.trim(),
    comment: comment.value.trim(),
  };
};

// Sends JSON to data-endpoint. Without an endpoint nothing is sent.
const sendRequest = async (url, request) => {
  if (!url) {
    await new Promise(resolve => setTimeout(resolve, 700));
    return;
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
};

const showSuccess = (name, text) => {
  successNameRef.textContent = name.split(/\s+/)[0];
  successTextRef.textContent = text;
  contentRef.classList.add('is-sent');
  successRef.focus({ preventScroll: true });

  formRef.reset();
  // reset() clears the yacht radio, the trip itself stays
  updateTrip({});

  if (!isReducedMotion) {
    gsap.from(successRef, { y: 16, autoAlpha: 0, duration: 0.7 });
  }
};

if (contentRef && formRef && submitRef && successRef) {
  const sentText = successTextRef.textContent;
  const submitText = submitRef.textContent;

  inputRefs.forEach(inputRef => {
    inputRef.addEventListener('blur', () => {
      if (inputRef.value) validateInput(inputRef);
    });
    inputRef.addEventListener('input', () => {
      const isInvalid = getFieldRef(inputRef).classList.contains('is-invalid');
      if (isInvalid) validateInput(inputRef);
    });
  });

  formRef.addEventListener('submit', async event => {
    event.preventDefault();
    const invalidRefs = inputRefs.filter(inputRef => !validateInput(inputRef));
    if (invalidRefs.length > 0) {
      invalidRefs[0].focus();
      return;
    }

    const request = getRequest();
    const { endpoint } = formRef.dataset;
    failRef.hidden = true;
    submitRef.disabled = true;
    submitRef.textContent = 'Sending…';

    try {
      await sendRequest(endpoint, request);
      showSuccess(request.name, endpoint ? sentText : PREVIEW_TEXT);
    } catch {
      failRef.hidden = false;
    }

    submitRef.disabled = false;
    submitRef.textContent = submitText;
    ScrollTrigger.refresh();
  });

  resetRef?.addEventListener('click', () => {
    contentRef.classList.remove('is-sent');
    formRef.elements.name.focus();
    ScrollTrigger.refresh();
  });
}
