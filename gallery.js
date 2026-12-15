const viewer = document.querySelector('.viewer');
const photos = [...document.querySelectorAll('.photo a')];

if (typeof viewer.showModal === 'function') {
  const picture = viewer.querySelector('img');
  const caption = viewer.querySelector('#photo-caption');
  let current = 0;

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const link = photos[current];
    picture.src = link.href;
    picture.alt = link.querySelector('img').alt;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
  }

  photos.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      viewer.showModal();
    });
  });
  viewer.querySelector('#previous').addEventListener('click', () => showPhoto(current - 1));
  viewer.querySelector('#next').addEventListener('click', () => showPhoto(current + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
  });
}
