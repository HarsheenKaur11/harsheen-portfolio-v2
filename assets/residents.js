// Coordinates are ground contacts in the map's 1536 × 1024 viewBox.
// Each waypoint is [x, y, seconds to linger]. Speeds are map units per second.
const residents = [
  {
    id: 'student',
    height: 41,
    speed: 12,
    night: 0,
    route: [
      [349, 483, 3],
      [359, 478],
      [376, 469, 5],
    ],
  },
  {
    id: 'developer',
    height: 40,
    speed: 26,
    night: 0.65,
    clip: 'arcade',
    route: [
      [551, 374, 4],
      [548, 413],
      [544, 453],
      [534, 478],
      [519, 493],
      [511, 506],
      [524, 515],
      [565, 534],
      [612, 549],
      [638, 564],
      [679, 563],
      [727, 564],
      [826, 564],
      [873, 562],
      [923, 557],
      [973, 544],
      [1004, 531, 6],
    ],
  },
  {
    id: 'explorer',
    height: 45,
    speed: 14,
    night: 0,
    route: [
      [889, 613, 6],
      [906, 608],
      [935, 603, 3],
    ],
  },
  { id: 'coffee-lover', height: 38, speed: 0, night: 0, facing: -1, foot: 0.41, route: [[1054, 779]] },
  {
    id: 'traveller',
    height: 54,
    speed: 16,
    night: 0.55,
    foot: 0.43,
    route: [
      [793, 790, 2],
      [798, 751],
      [793, 724],
      [776, 693, 5],
    ],
  },
  {
    id: 'little-robot',
    height: 32,
    speed: 11,
    night: 0.45,
    route: [
      [1052, 508, 2],
      [1076, 518],
      [1105, 524, 4],
    ],
  },
  {
    id: 'neighbourhood-cat',
    height: 20,
    speed: 10,
    night: 0,
    route: [
      [643, 619, 4],
      [660, 613],
      [678, 606, 3],
    ],
  },
  {
    id: 'tour-guide',
    height: 59,
    speed: 24,
    night: 1,
    foot: 0.39,
    route: [
      [704, 906],
      [727, 889],
      [746, 872],
      [764, 856],
    ],
  },
];

// The camera transforms this SVG along with the map. No geometry reads in the frame loop.
function mountResidents(scene) {
  const ns = 'http://www.w3.org/2000/svg';
  function svg(parent, tag, attrs = {}) {
    const el = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    parent.append(el);
    return el;
  }
  const layer = svg(scene, 'svg', {
    class: 'residents',
    viewBox: '0 0 1536 1024',
    'aria-hidden': 'true',
    focusable: 'false',
  });
  scene.insertBefore(layer, scene.querySelector('.landmark'));
  // Foreground silhouettes along the path from the lab to the studio.
  const cut = svg(svg(layer, 'defs'), 'clipPath', { id: 'arcade' });
  svg(cut, 'path', {
    'clip-rule': 'evenodd',
    d:
      'M0 0H1536V1024H0Z ' +
      'M531 383L543 373 559 364 563 402 558 421 582 438 582 467 561 476 531 479 508 467 517 432 535 418Z ' +
      'M521 482L529 476 537 483 532 502 533 546 524 546 526 502Z ' +
      'M380 552L435 526 497 501 528 546 591 548 634 588 614 642 380 642Z ' +
      'M625 568L638 554 648 546 668 542 682 547 683 558 699 557 706 583 638 604Z ' +
      'M863 580L871 555 890 560 904 548 923 541 932 553 933 594 896 591Z',
  });
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = $('ambience');
  let paused = store.get('hk-ambience', 'on') === 'off',
    inView = false,
    frameId = 0,
    previous = 0,
    guideTarget = 0;
  const actors = [];
  function draw(actor, step = 0) {
    const { node, figure, x, y, face } = actor;
    node.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px)';
    figure.style.transform = 'translateY(' + (-step).toFixed(2) + 'px) scaleX(' + face + ')';
  }
  function createActor(person) {
    const { id, height, route, foot = 0.5, facing = 1, clip } = person;
    const group = svg(layer, 'g', clip ? { 'clip-path': 'url(#' + clip + ')' } : {});
    const node = svg(group, 'g', { 'data-resident': id });
    const [x, y, wait = 0] = route[0];
    svg(node, 'ellipse', {
      cx: 0,
      cy: -0.6,
      rx: height * 0.29,
      ry: height * 0.072,
      fill: '#301c19',
      opacity: '.34',
    });
    const figure = svg(node, 'image', { height, y: -height });
    const actor = { ...person, node, figure, x, y, wait, face: facing, index: 0, direction: 1, phase: 0 };
    // Until the asset is available there should be neither a broken icon nor a floating shadow.
    node.style.visibility = 'hidden';
    const probe = new Image();
    probe.onload = () => {
      const w = (height * probe.naturalWidth) / probe.naturalHeight;
      figure.setAttribute('width', w);
      figure.setAttribute('href', probe.src);
      figure.setAttribute('x', -w * foot);
      node.style.visibility = 'visible';
      actor.ready = true;
      schedule();
    };
    probe.onerror = () => group.remove();
    probe.src = 'assets/world/residents/' + id + '.webp';
    draw(actor);
    return actor;
  }
  // Paint the rear routes first. Crossing the plaza is masked by its foreground scenery.
  function start() {
    if (actors.length) return;
    for (const p of [...residents].sort((a, b) => a.route[0][1] - b.route[0][1])) actors.push(createActor(p));
    schedule();
  }
  function move(actor, dt) {
    const guide = actor.id === 'tour-guide';
    const speed = actor.speed * (timeOfDay === 'night' ? actor.night : 1);
    if (!actor.ready || !speed) return;
    if (guide) {
      if (
        actor.index === guideTarget &&
        actor.x === actor.route[guideTarget][0] &&
        actor.y === actor.route[guideTarget][1]
      )
        return;
      const direction = guideTarget > 0 ? 1 : -1;
      if (actor.direction !== direction && actor.x !== actor.route[actor.index][0])
        actor.index += actor.direction;
      actor.direction = direction;
    }
    if (actor.wait > 0) {
      actor.wait -= dt;
      return;
    }
    const next = actor.index + actor.direction;
    const [x, y, wait = 0] = actor.route[next];
    const dx = x - actor.x,
      dy = y - actor.y,
      distance = Math.hypot(dx, dy);
    const stride = Math.min(distance, speed * dt);
    if (Math.abs(dx) > 1) actor.face = Math.sign(dx);
    if (stride >= distance) {
      actor.x = x;
      actor.y = y;
      actor.index = next;
      actor.wait = wait;
      if (!next || next === actor.route.length - 1) actor.direction *= -1;
    } else {
      actor.x += (stride * dx) / distance;
      actor.y += (stride * dy) / distance;
    }
    actor.phase += (stride * Math.PI) / (actor.height * 0.28);
    draw(
      actor,
      actor.wait || (guide && actor.index === guideTarget)
        ? 0
        : Math.abs(Math.sin(actor.phase)) * actor.height * 0.036,
    );
  }
  function tick(now) {
    if (!previous) previous = now;
    if (now - previous >= 1000 / 32) {
      const dt = Math.min(0.08, (now - previous) / 1000);
      previous = now;
      for (const actor of actors) move(actor, dt);
    }
    frameId = requestAnimationFrame(tick);
  }
  function schedule() {
    const play =
      inView &&
      !document.hidden &&
      !modal.open &&
      !paused &&
      !motion.matches &&
      actors.some((a) => a.ready && a.speed);
    if (play && !frameId) {
      previous = 0;
      frameId = requestAnimationFrame(tick);
    }
    if (!play && frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }
  function refresh() {
    toggle.disabled = motion.matches;
    toggle.classList.toggle('paused', paused && !motion.matches);
    toggle.textContent = motion.matches ? 'Reduced motion' : paused ? 'Resume ambience' : 'Pause ambience';
    toggle.title = motion.matches ? 'Movement is off in your device settings' : toggle.textContent;
    schedule();
  }
  toggle.onclick = () => {
    paused = !paused;
    store.set('hk-ambience', paused ? 'off' : 'on');
    refresh();
  };
  motion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', schedule);
  new MutationObserver(schedule).observe(modal, { attributes: true, attributeFilter: ['open'] });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }).observe(scene.closest('.map-viewport'));
  refresh();
  return {
    start,
    guide(active) {
      guideTarget = active ? residents.find((p) => p.id === 'tour-guide').route.length - 1 : 0;
    },
  };
}
