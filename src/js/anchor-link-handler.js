import { onScrollToElement, onScrollToRentForm } from './scroll';
import { closeMobileMenu } from './open-close-mobile-menu';

document.addEventListener('click', event => {
  const linkRef = event.target.closest('a[href^="#"]');
  if (!linkRef) return;

  const id = linkRef.getAttribute('href').slice(1);
  if (!id) {
    event.preventDefault();
    return;
  }
  // "Skip to content" keeps its native behaviour
  if (id === 'main' || !document.getElementById(id)) return;

  event.preventDefault();
  closeMobileMenu();
  if (id === 'rent') {
    onScrollToRentForm();
  } else {
    onScrollToElement(id);
  }
  history.replaceState(null, '', id === 'hero' ? location.pathname : `#${id}`);
});
