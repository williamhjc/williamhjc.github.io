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

const trailer = document.querySelector('#trailer');
const player = trailer.querySelector('video');
const title = trailer.querySelector('h2');
const sourceLink = trailer.querySelector('.video-source');
const trailers = {
  coffee: { title: '金牌咖啡师', appId: '1097744' },
  forest: { title: '我在山里捡菌子', appId: '1011097' },
};

for (const trigger of document.querySelectorAll('[data-trailer]')) {
  trigger.addEventListener('click', () => {
    const name = trigger.dataset.trailer;
    const game = trailers[name];
    title.textContent = game.title;
    player.poster = `assets/${name}-trailer.jpg`;
    player.src = `assets/${name}-trailer.mp4`;
    sourceLink.href = `https://www.taptap.cn/app/${game.appId}`;
    trailer.showModal();
    player.play().catch(() => {});
  });
}

trailer.querySelector('.close').addEventListener('click', () => trailer.close());
trailer.addEventListener('click', event => {
  if (event.target === trailer) trailer.close();
});
trailer.addEventListener('close', () => {
  player.pause();
  player.removeAttribute('src');
  player.load();
});
