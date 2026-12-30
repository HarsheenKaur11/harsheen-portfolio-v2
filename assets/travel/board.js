function renderTravelBoard(board) {
  const photos = [
    ['shimla-sun', 'Shimla', 'The sun just above the mountain ridges, framed by a dark cedar silhouette.', 'wide'],
    ['chail', 'Chail', 'A little red house nestled among evergreens on a misty hillside.'],
    ['jaipur', 'Jaipur', 'A peacock on a woodland path seen through bright green leaves.'],
    ['stone', 'Carved in stone', 'Rows of elaborate stone carvings in warm sunlight against a blue sky.'],
    ['nursery', 'Sunder Nursery', 'A red jar raised under a gold parasol beside a garden fountain.'],
    ['mussoorie', 'Mussoorie', 'Houses climbing a sunlit hillside, seen from a balcony.', 'wide'],
    ['shimla', 'Shimla', 'A red fire engine outside a stone building with three dormer windows.'],
    ['satpura', 'Satpura Tiger Reserve', 'A wooden sign in Hindi at Madhai, with two carved squirrels.', 'square'],
    ['brick', 'Brick by brick', 'A tree overlooking the terraces and circular foundations of red brick ruins.', 'square'],
    ['fields', 'Last light', 'The sun touching the tree line beyond a green field.'],
    ['maham', 'Maham', 'A lone tree against layers of hazy blue hills.', 'wide']
  ];
  const prints = board.querySelector('.travel-prints');
  const viewer = board.querySelector('.travel-viewer');
  const full = viewer.querySelector('.travel-full');
  const format = n => String(n).padStart(2, '0');
  let current = 0;

  function show(index) {
    current = (index + photos.length) % photos.length;
    const [file, caption, description] = photos[current];
    full.alt = description;
    full.src = 'assets/travel/' + file + '.webp';
    viewer.querySelector('.travel-count').textContent = format(current + 1) + ' / ' + format(photos.length);
    viewer.querySelector('.travel-caption').textContent = caption;
    if (!viewer.open) viewer.showModal();
  }

  photos.forEach(([file, caption, description, size], index) => {
    const print = document.createElement('button');
    print.type = 'button';
    print.className = 'travel-print';
    if (size) print.classList.add('print-' + size);
    print.setAttribute('aria-haspopup', 'dialog');
    const photo = new Image();
    photo.alt = description;
    photo.loading = 'lazy';
    photo.decoding = 'async';
    photo.src = 'assets/travel/' + file + '.webp';
    const title = document.createElement('span');
    title.textContent = caption;
    const number = document.createElement('small');
    number.textContent = format(index + 1);
    print.append(photo, title, number);
    print.onclick = () => show(index);
    prints.append(print);
  });

  viewer.querySelector('.travel-close').onclick = () => viewer.close();
  viewer.querySelector('.travel-prev').onclick = () => show(current - 1);
  viewer.querySelector('.travel-next').onclick = () => show(current + 1);
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.stopPropagation(); // Keep the underlying room in place.
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let start;
  full.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  full.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 2) {
      show(current + (dx < 0 ? 1 : -1));
    }
    start = null;
  });
}
