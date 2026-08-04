import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

export function initSliders() {
  const victories = document.querySelector('[data-victories-slider]');

  if (victories) {
    new Swiper(victories, {
      modules: [Navigation],
      slidesPerView: 1.1,
      spaceBetween: 20,
      navigation: {
        prevEl: '[data-victories-prev]',
        nextEl: '[data-victories-next]',
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      },
    });
  }

  const instructions = document.querySelector('[data-instructions-slider]');

  if (instructions) {
    new Swiper(instructions, {
      modules: [Navigation, Pagination],
      slidesPerView: 1.1,
      spaceBetween: 20,
      navigation: {
        prevEl: '[data-instructions-prev]',
        nextEl: '[data-instructions-next]',
      },
      pagination: {
        el: '[data-instructions-pagination]',
        clickable: true,
      },
      breakpoints: {
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
        1280: { slidesPerView: 5 },
      },
    });
  }
}
