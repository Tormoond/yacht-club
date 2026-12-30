const headerRef = document.querySelector('.js-header');
const mobileMenuRef = document.querySelector('.js-mobile-menu');

if (headerRef) {
  let lastY = window.scrollY;

  // Hides the header on the way down, brings it back on the way up
  const onScroll = () => {
    const y = window.scrollY;
    const isMenuOpen = mobileMenuRef?.classList.contains('is-open');

    headerRef.classList.toggle('is-scrolled', y > 24);
    if (y > lastY + 4 && y > window.innerHeight * 0.9 && !isMenuOpen) {
      headerRef.classList.add('is-hidden');
    }
    if (y < lastY - 4 || y < 120) {
      headerRef.classList.remove('is-hidden');
    }
    lastY = y;
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  headerRef.addEventListener('focusin', () =>
    headerRef.classList.remove('is-hidden')
  );
  onScroll();
}
