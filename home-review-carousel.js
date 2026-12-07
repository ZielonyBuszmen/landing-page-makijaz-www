document.querySelectorAll('.home-review-carousel').forEach(carousel => {
  const track = carousel.querySelector('.home-review-carousel__track');
  const cards = [...track.querySelectorAll('.home-review-card')];
  const previous = carousel.querySelector('.home-review-carousel__arrow--prev');
  const next = carousel.querySelector('.home-review-carousel__arrow--next');
  let destination = null;
  let scrollTimer;
  const maxScroll = () => track.scrollWidth - track.clientWidth;

  function updateArrows() {
    previous.setAttribute('aria-disabled', String(track.scrollLeft < 2));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= maxScroll() - 2));
  }

  function updateClipping() {
    for (const card of cards) {
      const excerpt = card.querySelector('.home-review-card__excerpt');
      const image = excerpt.querySelector('img');
      card.classList.toggle('is-clipped', image.getBoundingClientRect().bottom > excerpt.getBoundingClientRect().bottom + 1);
    }
    updateArrows();
  }

  function move(direction) {
    const gap = parseFloat(getComputedStyle(track).columnGap);
    const step = cards[0].getBoundingClientRect().width + gap;
    if (!step) return;
    const position = destination ?? track.scrollLeft;
    const index = Math.round(position / step) + direction;
    destination = Math.max(0, Math.min(maxScroll(), index * step));
    track.scrollTo({ left: destination });
  }

  function releaseDestination() {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => { destination = null; }, 120);
  }

  track.addEventListener('scroll', () => {
    updateArrows();
    releaseDestination();
  }, { passive: true });

  for (const event of ['pointerdown', 'wheel']) {
    track.addEventListener(event, () => { destination = null; }, { passive: true });
  }

  previous.addEventListener('click', () => {
    if (previous.getAttribute('aria-disabled') === 'false') move(-1);
  });
  next.addEventListener('click', () => {
    if (next.getAttribute('aria-disabled') === 'false') move(1);
  });

  track.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        move(-1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        move(1);
        break;
      case 'Home':
      case 'End':
        event.preventDefault();
        destination = null;
        track.scrollTo({ left: event.key === 'Home' ? 0 : maxScroll() });
        break;
    }
  });

  cards.forEach(card => card.querySelector('img').addEventListener('load', updateClipping));
  new ResizeObserver(() => {
    destination = null;
    updateClipping();
  }).observe(track);
  updateClipping();
});
