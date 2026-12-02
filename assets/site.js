const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const caption = lightbox.querySelector('.lightbox-caption');

document.querySelectorAll('.thumb').forEach((thumb) => {
  thumb.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !lightbox.showModal) return;

    event.preventDefault();
    lightboxImage.src = thumb.href;
    lightboxImage.alt = thumb.querySelector('img').alt;
    caption.textContent = lightboxImage.alt;
    lightbox.showModal();
  });
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener('close', () => {
  lightboxImage.removeAttribute('src');
});
