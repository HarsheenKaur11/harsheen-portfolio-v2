// A single transform keeps both renders, the clickable outlines and their signs together.
const world = (() => {
  const map = $('map'),
    scene = map.querySelector('.scene'),
    viewport = map.parentElement;
  const legend = $('city-legend'),
    light = modal.querySelector('[data-light]');
  const hint = $('map-hint'),
    defaultHint = hint.textContent;
  const pct = (value, total) => (value * 100) / total + '%';
  const num = (i) => String(i + 1).padStart(2, '0');

  scene.innerHTML = buildings
    .map(
      ({ id, title, points, detail }) => `
    <button class="landmark" data-building="${id}" data-destination="${id}" aria-description="${detail}" title="${detail}">
      <svg viewBox="0 0 1536 1024" aria-hidden="true"><polygon points="${points}"/></svg>
      <span class="plate">${title}</span>
    </button>`,
    )
    .join('');
  legend.innerHTML = buildings
    .map(({ id, title }, i) => `<button data-destination="${id}"><span>${num(i)}</span>${title}</button>`)
    .join('');
  const signs = Array.from(scene.querySelectorAll('button'));
  signs.forEach((sign, i) => {
    const [x, y, w, h] = buildings[i].plate;
    sign.style.setProperty('--x', pct(x, 1536));
    sign.style.setProperty('--y', pct(y, 1024));
    sign.style.setProperty('--w', pct(w, 1536));
    sign.style.setProperty('--h', pct(h, 1024));
  });
  const cast = mountResidents(scene);
  const startTour = $('start-tour'),
    guideBar = $('guide-bar'),
    nextButton = $('next-stop');
  let guiding = false;
  function nextStop() {
    return guiding && buildings.find((place) => !visited.has(place.id));
  }
  function updateGuide() {
    if (!visited.size) guiding = false;
    const next = nextStop();
    if (!next) guiding = false;
    guideBar.hidden = !guiding;
    cast.guide(guiding);
    signs.forEach((sign) => sign.classList.toggle('suggested', sign.dataset.building === next?.id));
    if (next) {
      nextButton.textContent = 'Next · ' + next.title + ' →';
      startTour.textContent = 'Continue tour →';
    } else {
      startTour.textContent = 'Start exploring →';
    }
  }
  startTour.onclick = () => {
    guiding = true;
    const first = nextStop() || buildings[0];
    openDestination(first.id);
  };
  nextButton.onclick = () => {
    const next = nextStop();
    if (next) openDestination(next.id);
  };
  $('skip-tour').onclick = () => {
    guiding = false;
    updateGuide();
    startTour.focus({ preventScroll: true });
  };
  document.addEventListener('tour-progress', updateGuide);
  modal.addEventListener('close', () => {
    if (mode === 'city' && lastFocus === nextButton && guideBar.hidden) startTour.focus();
  });
  const opposite = (t) => (t === 'day' ? 'night' : 'day');
  const images = {};
  function loadCity(t, primary) {
    if (images[t]) return;
    const img = new Image(1536, 1024);
    images[t] = img;
    img.alt = '';
    img.fetchPriority = primary ? 'high' : 'low';
    img.onload = img.onerror = () => {
      updateLight();
      if (primary) loadCity(opposite(t), false);
    };
    img.sizes = '(max-width: 950px) 100vw, 66vw';
    img.srcset = `assets/world/city-${t}-sm.webp 900w, assets/world/city-${t}.webp 1536w`;
    img.src = `assets/world/city-${t}.webp`;
    scene.prepend(img);
  }
  function updateLight() {
    const day = timeOfDay === 'day';
    modal.classList.toggle('after-dark', !day);
    light.textContent = day ? '☾ Night' : '☀ Day';
    light.title = 'Switch to ' + opposite(timeOfDay);
    if (mode !== 'city') return;
    const current = images[timeOfDay],
      other = images[opposite(timeOfDay)];
    const visible = current?.naturalWidth ? current : other;
    for (const img of Object.values(images)) img.classList.toggle('visible', img === visible);
    if (visible?.naturalWidth) cast.start();
    const failed =
      Object.values(images).length === 2 && Object.values(images).every((i) => i.complete && !i.naturalWidth);
    viewport.classList.toggle('failed', failed);
    viewport.querySelector('.map-error').hidden = !failed;
  }
  function enter() {
    loadCity(timeOfDay, true);
    updateLight();
  }
  if (mode === 'city') enter();
  document.addEventListener('enter-city', enter);
  document.addEventListener('city-light', updateLight);
  light.onclick = () => setDay(opposite(timeOfDay));

  let x = 0,
    y = 0;
  const clamp = (n, bound) => Math.min(bound, Math.max(-bound, n));
  function setZoom(value, dx = x, dy = y) {
    zoom = Math.min(3, Math.max(1, value));
    x = clamp(dx, (viewport.clientWidth * (zoom - 1)) / 2);
    y = clamp(dy, (viewport.clientHeight * (zoom - 1)) / 2);
    map.style.transform = `translate(${x}px,${y}px) scale(${zoom})`;
    viewport.classList.toggle('magnified', zoom > 1);
    document.querySelector('[data-zoom=reset]').textContent = +zoom.toFixed(2) + '×';
    document.querySelector('[data-zoom=out]').disabled = zoom <= 1;
    document.querySelector('[data-zoom=in]').disabled = zoom >= 3;
    hint.textContent =
      zoom > 1 ? 'Drag to pan or use arrow keys on a landmark. Tap the scale to reset.' : defaultHint;
  }
  window.addEventListener('resize', () => setZoom(zoom));
  function frame(i) {
    const [a, b] = buildings[i].plate;
    if (zoom > 1)
      setZoom(
        zoom,
        (0.5 - a / 1536) * viewport.clientWidth * zoom,
        (0.5 - b / 1024) * viewport.clientHeight * zoom,
      );
  }
  signs.forEach((button, i) => {
    button.onfocus = () => {
      if (button.matches(':focus-visible') && !modal.open) frame(i);
    };
    const item = legend.children[i];
    for (const ev of ['pointerenter', 'focus']) item.addEventListener(ev, () => button.classList.add('lit'));
    for (const ev of ['pointerleave', 'blur'])
      item.addEventListener(ev, () => button.classList.remove('lit'));
  });
  viewport.onkeydown = (e) => {
    const delta = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key];
    if (delta && zoom > 1) {
      e.preventDefault();
      setZoom(zoom, x + delta[0], y + delta[1]);
    }
  };

  // At 1× leave single-finger vertical scrolling to the page. Capture only a real drag.
  const pointers = new Map();
  let moved = false,
    start;
  function gesture() {
    const [a, b = a] = pointers.values(),
      r = viewport.getBoundingClientRect();
    return {
      cx: (a.clientX + b.clientX - r.left - r.right) / 2,
      cy: (a.clientY + b.clientY - r.top - r.bottom) / 2,
      distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
    };
  }
  function begin() {
    start = { ...gesture(), zoom, x, y };
  }
  viewport.onpointerdown = (e) => {
    if (e.button !== 0 || pointers.size >= 2) return;
    if (!pointers.size) moved = false;
    pointers.set(e.pointerId, e);
    begin();
  };
  viewport.onpointermove = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, e);
    if (pointers.size === 1 && zoom === 1) return;
    const { cx, cy, distance } = gesture();
    if (!moved && Math.hypot(cx - start.cx, cy - start.cy, distance - start.distance) < 5) return;
    moved = true;
    viewport.setPointerCapture(e.pointerId);
    viewport.classList.add('dragging');
    const z = Math.min(3, Math.max(1, start.zoom * (start.distance ? distance / start.distance : 1)));
    setZoom(z, cx - ((start.cx - start.x) * z) / start.zoom, cy - ((start.cy - start.y) * z) / start.zoom);
  };
  function release(e) {
    if (!pointers.delete(e.pointerId)) return;
    if (pointers.size) begin();
    else viewport.classList.remove('dragging');
  }
  viewport.onpointerup = viewport.onpointercancel = release;
  viewport.addEventListener('pointerleave', (e) => {
    if (!viewport.hasPointerCapture(e.pointerId)) release(e);
  });
  viewport.addEventListener(
    'click',
    (e) => {
      if (moved && e.detail) e.stopPropagation();
    },
    true,
  );

  function positionRooms() {
    modal.querySelectorAll('.house [data-room]').forEach(button => {
      const [x, y, w, h] = rooms[button.dataset.room].rect;
      Object.assign(button.style, {
        left: pct(x, 1199), top: pct(y, 1072), width: pct(w, 1199), height: pct(h, 1072)
      });
    });
  }

  function house() {
    const cottage = `src="assets/world/my-home-six-rooms.webp" width="1199" height="1312"
          srcset="assets/world/my-home-six-rooms-sm.webp 600w, assets/world/my-home-six-rooms.webp 1199w"
          sizes="(max-width: 700px) 90vw, 490px"`;
    return `<div class="home-view">
      <div class="house">
        <img ${cottage} alt="Cottage with reading and writing rooms above the music and travel rooms">
        <img ${cottage} class="house-porch" alt="">
        ${rooms
          .map(
            ({ title }, i) => `<button data-room="${i}" aria-label="${title}" aria-pressed="false">
          <span>${title}</span></button>`,
          )
          .join('')}
      </div>
      <div class="room-guide">
        <div class="eyebrow">Inside the cottage</div>
        <p>A quiet little space for the things that make me, me.</p>
        <div class="room-list" role="group" aria-label="Choose a room">
          ${rooms.map(({ title }, i) => `<button data-room="${i}" aria-pressed="false"><span>${num(i)}</span>${title}</button>`).join('')}
        </div>
      </div>
    </div>
    <section class="room-detail" hidden>
      <div class="room-stage"></div>
      <span role="status" class="room-update"></span>
      <nav class="room-controls" aria-label="Browse rooms">
        <button data-step="-1" aria-label="Previous room">← Previous<span> room</span></button>
        <button data-close>Return to neighbourhood</button>
        <button data-step="1" aria-label="Next room">Next<span> room</span> →</button>
      </nav>
    </section>`;
  }

  let selected = 0, origin, homeScroll = 0, closingRoom = false;
  function chooseRoom(i, trigger) {
    const detail = modal.querySelector('.room-detail');
    if (trigger) {
      origin = trigger;
      homeScroll = modal.scrollTop;
      modal.querySelector('.home-view').hidden = true;
      detail.hidden = false;
      modal.classList.add('room-open');
      modal.setAttribute('aria-labelledby', 'hobby-title');
    }
    selected = (i + rooms.length) % rooms.length;
    const { label, title, description, template, collection, note, art, overlap, links = [] } = rooms[selected];
    const stage = detail.querySelector('.room-stage');
    const focusTitle = trigger || stage.contains(document.activeElement) || detail.querySelector('[data-collection]:focus-within');
    detail.querySelector('[data-collection]')?.remove();
    if (template) {
      stage.replaceChildren($(template).content.cloneNode(true));
    } else {
      stage.style.setProperty('--overlap', '-' + overlap + '%');
      const src = 'assets/world/home-rooms/' + art;
      stage.innerHTML = `
        <img class="room-art" alt="" width="1536" height="1024"
          sizes="(max-width: 700px) 96vw, min(94vw, 1020px)"
          srcset="${src}-sm.webp 768w, ${src}.webp 1536w" src="${src}.webp">
        <article class="room-panel">
          <div class="room-text">
            <div class="room-label">${label}</div>
            <h3 id="hobby-title" tabindex="-1">${title}</h3>
            <p>${description}</p>
          </div>
          <div class="room-story">
            <p>${note}</p>
            ${links.length ? `<div class="room-links">${links.map(({ name, url }) =>
              `<a href="${url}" target="_blank" rel="noopener">${name} ↗</a>`).join('')}</div>` : ''}
          </div>
        </article>`;
    }
    if (collection) {
      const section = $(collection).content.firstElementChild.cloneNode(true);
      section.dataset.collection = collection;
      if (collection === 'music-collection') renderMusicShelf(section, musicShelf);
      if (collection === 'travel-collection') renderTravelBoard(section);
      const heading = section.querySelector('h4');
      const jump = document.createElement('a');
      jump.className = collection.replace('-collection', '-jump');
      jump.href = '#' + heading.id;
      jump.textContent = heading.textContent + ' ↓';
      jump.dataset.collectionLink = '';
      stage.querySelector('.room-story').append(jump);
      stage.after(section);
    }
    const image = stage.querySelector('img');
    if (image) image.onerror = () => image.hidden = true;
    modal.scrollTop = 0;
    if (focusTitle) $('hobby-title').focus({ preventScroll: true });
    else detail.querySelector('[role=status]').textContent = template ? $('hobby-title').textContent : title + '. ' + description;
  }
  function restoreHome() {
    modal.classList.remove('room-open');
    modal.setAttribute('aria-labelledby', 'modal-title');
    modal.querySelector('.home-view').hidden = false;
    modal.querySelector('.room-detail').hidden = true;
    modal.querySelector('.room-stage').replaceChildren();
    modal.querySelector('[data-collection]')?.remove();
    modal.querySelectorAll('[data-room]').forEach(b => {
      b.setAttribute('aria-pressed', String(+b.dataset.room === selected));
    });
    // History traversal can restore the document focus after popstate.
    requestAnimationFrame(() => {
      if (!modal.open || !origin.isConnected || modal.classList.contains('room-open')) return;
      modal.scrollTop = homeScroll;
      origin.focus({ preventScroll: true });
      origin.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    });
  }
  // One entry for the room, regardless of how often Previous/Next is used.
  function stepRoom(direction) {
    chooseRoom(selected + direction);
    history.replaceState({ homeRoom: selected }, '');
  }
  modal.addEventListener('click', (e) => {
    const collectionLink = e.target.closest('[data-collection-link], [data-writing-link]');
    const sizeButton = e.target.closest('[data-verse-size]');
    if (collectionLink || sizeButton) {
      // Stay inside the current room and leave the city's URL and history intact.
      e.preventDefault();
      let target;
      if (collectionLink) {
        const heading = $(collectionLink.hash.slice(1));
        heading.focus({ preventScroll: true });
        target = heading.closest('.verse-piece, .writing-preface, nav, [data-collection]');
      } else {
        target = sizeButton.closest('.verse-piece');
        const large = target.classList.toggle('verse-large');
        sizeButton.setAttribute('aria-pressed', String(large));
        sizeButton.innerHTML = large ? '<span aria-hidden="true">↙</span> Collapse' : '<span aria-hidden="true">↗</span> Expand';
      }
      target.scrollIntoView({
        block: 'start',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
      return;
    }
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.room !== undefined) {
      chooseRoom(+b.dataset.room, b);
      history.pushState({ homeRoom: selected }, '');
    } else if (b.dataset.step) stepRoom(+b.dataset.step);
    else if (b.hasAttribute('data-home')) history.back();
  });
  modal.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('room-open') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      stepRoom(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  function restoreRoomState(state) {
    if (closingRoom) {
      closingRoom = false;
      requestAnimationFrame(() => {
        if (!modal.open && lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
      });
      return true;
    }
    if (mode !== 'city') return false;
    if (Number.isInteger(state?.homeRoom) && rooms[state.homeRoom]) {
      if (!modal.open || modalContext !== 'home') openDestination('home');
      chooseRoom(state.homeRoom, modal.querySelector('.room-list [data-room="' + state.homeRoom + '"]'));
      return true;
    }
    if (modal.open && modal.classList.contains('room-open')) {
      restoreHome();
      return true;
    }
    return false;
  }
  modal.addEventListener('close', () => {
    if (!modal.classList.contains('room-open')) return;
    modal.classList.remove('room-open');
    modal.setAttribute('aria-labelledby', 'modal-title');
    if (Number.isInteger(history.state?.homeRoom)) {
      closingRoom = true;
      history.back();
    }
  });
  function clearFocus() {
    scene.classList.remove('approach');
    signs.forEach((b) => b.classList.remove('selected'));
  }
  modal.addEventListener('close', clearFocus);
  function detail(place, html) {
    clearFocus();
    const i = buildings.indexOf(place);
    const [a, b] = place.plate;
    signs[i].classList.add('selected');
    scene.style.transformOrigin = pct(a, 1536) + ' ' + pct(b, 1024);
    scene.classList.add('approach');
    if (place.id === 'home') return house();
    return `<div class="place-header">
      <img src="assets/world/${place.image}.webp" alt="" width="520" height="520">
      <div><div class="eyebrow">Stop ${num(i)} / 07</div><h3>${place.detail}</h3></div>
    </div>${html}`;
  }
  updateTour();
  setZoom(1);
  if (Number.isInteger(history.state?.homeRoom)) queueMicrotask(() => restoreRoomState(history.state));
  return { setZoom, detail, nextStop, restoreRoomState, positionRooms };
})();
