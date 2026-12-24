// Use the existing slider's continuous year index, where 1 BCE and CE 1 are adjacent.
function initAtlasRuler() {
  const root = document.getElementById('m-ruler');
  if (!root || root.firstElementChild) return;
  const dial = document.createElement('canvas');
  dial.setAttribute('aria-hidden', 'true');
  root.append(dial);
  root.tabIndex = 0;
  root.setAttribute('role', 'slider');
  root.setAttribute('aria-label', '年份，左右慢滑逐年选择，快滑两倍速，也可点按刻度');
  root.setAttribute('aria-valuemin', MIN_YEAR);
  root.setAttribute('aria-valuemax', MAX_YEAR);
  const ctx = dial.getContext('2d');
  const pitch = 8.65;
  // CSS pixels/ms. Separate thresholds prevent flicker near the cutoff.
  const fastOn = .65, fastOff = .38;
  let width = 0, last, drag, idleTimer;
  function draw(year) {
    if (!width || year === last) return;
    last = year;
    root.setAttribute('aria-valuenow', year);
    root.setAttribute('aria-valuetext', fullYear(year));
    ctx.clearRect(0, 0, width, 44);
    ctx.textAlign = 'center';
    ctx.font = '11px -apple-system, system-ui, sans-serif';
    const middle = indexFor(year), span = Math.ceil(width / (2 * pitch));
    for (let i = Math.max(middle - span, 0); i <= Math.min(middle + span, numberOfSteps); i++) {
      const x = width / 2 + (i - middle) * pitch;
      const value = yearFor(i);
      const major = value % 5 === 0 || value === 1;
      ctx.fillStyle = major ? '#75897f' : '#b3c1b7';
      ctx.fillRect(x - .65, 8, 1.3, major ? 13 : 7);
      if (major && x > 17 && x < width - 17) {
        ctx.fillStyle = '#53695f';
        ctx.fillText(value < 0 ? '前' + Math.abs(value) : String(value), x, 35);
      }
    }
    if (year === MIN_YEAR || year === MAX_YEAR) {
      ctx.fillStyle = '#63746b';
      const atStart = year === MIN_YEAR;
      ctx.fillText(atStart ? '← 向左滑动' : '向右滑动 →', width * (atStart ? .25 : .75), 26);
    }
  }
  function resize() {
    width = root.clientWidth;
    last = null;
    if (!width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    dial.width = Math.round(width * dpr);
    dial.height = Math.round(44 * dpr);
    ctx.scale(dial.width / width, dial.height / 44);
    draw(yearFor(+slider.value));
  }
  function select(index) {
    const next = clamp(Math.round(index), 0, numberOfSteps);
    if (next === +slider.value) return;
    slider.value = next;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function commit() {
    slider.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function normalSpeed() {
    clearTimeout(idleTimer);
    root.classList.remove('is-fast');
    if (drag) drag.fast = false;
  }
  function move(e) {
    const dx = drag.x - e.clientX;
    const distance = Math.abs(dx);
    if (!distance || (!drag.moved && distance < 4)) return;
    drag.moved = true;
    const dt = e.timeStamp - drag.time;
    if (drag.fast && dx * drag.previous < 0) normalSpeed();
    // Group the first few samples on high-refresh screens. A quick one-tick
    // correction is still precise, including just after reversing direction.
    if (!drag.fast && e.type === 'pointermove' && distance < 12 &&
        dt > 0 && dt < 20 && distance >= fastOn * dt) return;
    const speed = dt >= 4 ? distance / dt : 0;
    const fast = drag.fast ? dt < 4 || speed >= fastOff : distance >= 12 && speed >= fastOn;
    if (fast) {
      drag.fast = true;
      root.classList.add('is-fast');
      clearTimeout(idleTimer);
      idleTimer = setTimeout(normalSpeed, 110);
    } else if (drag.fast) normalSpeed();

    // Integrate each segment once. Keep fractional ticks and clamp at the
    // ends so slowing down or reversing never rescales the preceding drag.
    drag.index = clamp(drag.index + dx * (fast ? 2 : 1) / pitch, 0, numberOfSteps);
    drag.x = e.clientX;
    drag.time = e.timeStamp;
    drag.previous = dx;
    select(drag.index);
  }
  root.addEventListener('pointerdown', e => {
    if (drag || !e.isPrimary || e.button !== 0) return;
    stopPlaying();
    root.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, time: e.timeStamp, index: +slider.value,
      previous: 0, moved: false, fast: false };
  });
  root.addEventListener('pointermove', e => {
    if (drag?.id === e.pointerId) move(e);
  });
  function finish(e) {
    if (drag?.id !== e.pointerId) return;
    if (e.type === 'pointerup') {
      move(e);
      if (!drag.moved) {
        const offset = e.clientX - root.getBoundingClientRect().left - width / 2;
        select(drag.index + offset / pitch);
      }
    }
    normalSpeed();
    drag = null;
    commit();
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) root.addEventListener(type, finish);
  root.addEventListener('keydown', e => {
    const i = +slider.value;
    const dest = {
      ArrowLeft: i - 1, ArrowDown: i - 1, ArrowRight: i + 1, ArrowUp: i + 1,
      PageUp: i + 10, PageDown: i - 10, Home: 0, End: numberOfSteps
    }[e.key];
    if (!Number.isFinite(dest)) return;
    e.preventDefault();
    select(dest);
    commit();
  });
  globalThis.syncAtlasRuler = draw;
  new ResizeObserver(resize).observe(root);
  resize();
}
