// FROZZY GAMES — Interactive Screenshot & Evidence Lightbox

document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('[data-gallery-src]'));
  const modal = document.getElementById('lightboxModal');
  if (!items.length || !modal) return;

  const imgEl = document.getElementById('lightboxImg');
  const captionEl = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  let activeIndex = 0;

  const openAt = (idx) => {
    activeIndex = (idx + items.length) % items.length;
    const item = items[activeIndex];
    imgEl.src = item.dataset.gallerySrc;
    imgEl.alt = item.dataset.galleryCaption || 'Скриншот ПЕТРИККК: КАПУСТОНЬКО';
    captionEl.textContent = item.dataset.galleryCaption || '';
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  items.forEach((item, idx) => {
    item.addEventListener('click', () => openAt(idx));
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => openAt(activeIndex - 1));
  nextBtn?.addEventListener('click', () => openAt(activeIndex + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') openAt(activeIndex - 1);
    if (e.key === 'ArrowRight') openAt(activeIndex + 1);
  });
});
