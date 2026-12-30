import { tabletQuery } from './media-queries';
import { lockScroll, unlockScroll } from './scroll';

const headerRef = document.querySelector('.js-header');
const menuButtonRef = document.querySelector('.js-menu-button');
const mobileMenuRef = document.querySelector('.js-mobile-menu');

const isOpen = () => Boolean(mobileMenuRef?.classList.contains('is-open'));

const toggleMenu = open => {
  mobileMenuRef.classList.toggle('is-open', open);
  mobileMenuRef.setAttribute('aria-hidden', String(!open));
  menuButtonRef.setAttribute('aria-expanded', String(open));
  menuButtonRef.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};

const openMobileMenu = () => {
  toggleMenu(true);
  headerRef?.classList.remove('is-hidden');
  lockScroll();
  mobileMenuRef.querySelector('a')?.focus({ preventScroll: true });
};

export const closeMobileMenu = () => {
  if (!isOpen()) return;
  toggleMenu(false);
  unlockScroll();
};

if (menuButtonRef && mobileMenuRef) {
  menuButtonRef.addEventListener('click', () => {
    if (isOpen()) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return;
    closeMobileMenu();
    menuButtonRef.focus();
  });

  tabletQuery.addEventListener('change', closeMobileMenu);
}
