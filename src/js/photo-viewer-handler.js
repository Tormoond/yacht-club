import PhotoSwipeLightbox from 'photoswipe/lightbox';
import { isReducedMotion } from './media-queries';
import { lockScroll, unlockScroll } from './scroll';

// Links open the full-size photos from public/gallery
const lightbox = new PhotoSwipeLightbox({
  gallery: 'main',
  children: '.js-gallery-link',
  pswpModule: () => import('photoswipe'),
  showHideAnimationType: isReducedMotion ? 'none' : 'fade',
  bgOpacity: 0.94,
  padding: { top: 56, bottom: 84, left: 16, right: 16 },
});

lightbox.on('uiRegister', () => {
  lightbox.pswp.ui.registerElement({
    name: 'caption',
    className: 'photo-viewer-caption',
    appendTo: 'root',
    onInit: (captionRef, pswp) => {
      pswp.on('change', () => {
        const linkRef = pswp.currSlide.data.element;
        captionRef.textContent = linkRef?.dataset.caption ?? '';
      });
    },
  });
});

lightbox.on('beforeOpen', lockScroll);
lightbox.on('destroy', unlockScroll);
lightbox.init();
