const mobileDockRef = document.querySelector('.js-mobile-dock');

// The dock would repeat what is already on screen next to these blocks
const blockRefs = ['.js-hero', '.js-rent', '.js-footer']
  .map(selector => document.querySelector(selector))
  .filter(Boolean);

if (mobileDockRef) {
  const visibleBlocks = new Set(blockRefs);

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          visibleBlocks.add(target);
        } else {
          visibleBlocks.delete(target);
        }
      });
      const isOpen = visibleBlocks.size === 0;
      mobileDockRef.classList.toggle('is-open', isOpen);
      mobileDockRef.inert = !isOpen;
    },
    { rootMargin: '0px 0px -80px 0px' }
  );

  blockRefs.forEach(blockRef => observer.observe(blockRef));
}
