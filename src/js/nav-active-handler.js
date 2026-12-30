const navLinkRefs = document.querySelectorAll('.js-nav-link');
const sectionRefs = document.querySelectorAll('main > section[id]');

const setActiveLink = sectionId => {
  navLinkRefs.forEach(linkRef => {
    const isActive = linkRef.getAttribute('href') === `#${sectionId}`;
    linkRef.classList.toggle('is-active', isActive);
    if (isActive) {
      linkRef.setAttribute('aria-current', 'true');
    } else {
      linkRef.removeAttribute('aria-current');
    }
  });
};

// A section counts as current while it crosses the middle of the screen
const observer = new IntersectionObserver(
  entries => {
    const current = entries.find(entry => entry.isIntersecting);
    if (current) setActiveLink(current.target.id);
  },
  { rootMargin: '-45% 0px -50% 0px' }
);

sectionRefs.forEach(sectionRef => observer.observe(sectionRef));
