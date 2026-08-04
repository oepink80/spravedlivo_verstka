import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

const configs = {
  victories: {
    breakpoints: {
      768: { slidesPerView: 2.1 },
      1024: { slidesPerView: 3.2 },
      1280: { slidesPerView: 3.4 },
    },
  },
  instructions: {
    breakpoints: {
      768: { slidesPerView: 3.2 },
      1024: { slidesPerView: 4.2 },
      1280: { slidesPerView: 4.4 },
    },
  },
};

export function initSliders() {
  document.querySelectorAll('[data-slider]').forEach((el) => {
    const name = el.dataset.slider;
    const config = configs[name] || {};
    const pagination = document.querySelector(`[data-slider-pagination="${name}"]`);

    new Swiper(el, {
      modules: [Navigation, Pagination],
      slidesPerView: 1.1,
      spaceBetween: 24,
      navigation: {
        prevEl: `[data-slider-prev="${name}"]`,
        nextEl: `[data-slider-next="${name}"]`,
      },
      pagination: pagination ? { el: pagination, clickable: true } : false,
      ...config,
    });
  });
}
