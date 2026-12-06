const viewer = document.querySelector('#viewer');
const preview = viewer.querySelector('img');

for (const shot of document.querySelectorAll('.shot')) {
  shot.addEventListener('click', () => {
    const photo = shot.querySelector('img');
    preview.src = photo.currentSrc;
    preview.alt = photo.alt;
    viewer.showModal();
  });
}

viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
