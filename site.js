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

const gameSelect = document.querySelector('.select');
const games = Array.from(gameSelect.querySelectorAll('.world'));

gameSelect.addEventListener('keydown', event => {
  const current = games.indexOf(event.target);
  if (current < 0 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const direction = event.key === 'ArrowRight' ? 1 : -1;
  games[(current + direction + games.length) % games.length].focus();
});
