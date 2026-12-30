import { onScrollToRentForm } from './scroll';

const plannerRef = document.querySelector('.js-planner');

plannerRef?.addEventListener('submit', event => {
  event.preventDefault();
  onScrollToRentForm();
});
