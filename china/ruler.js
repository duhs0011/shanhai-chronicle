// Use the existing slider's continuous year index, where 1 BCE and CE 1 are adjacent.
function initAtlasRuler() {
  const root = document.getElementById('m-ruler');
  if (!root || root.firstElementChild) return;
  const dial = document.createElement('canvas');
  dial.setAttribute('aria-hidden', 'true');
  root.append(dial);
  root.tabIndex = 0;
  root.setAttribute('role', 'slider');
  root.setAttribute('aria-label', '年份，慢拖微调，快滑后按住可停止，也可点按刻度');
  root.setAttribute('aria-valuemin', MIN_YEAR);
  root.setAttribute('aria-valuemax', MAX_YEAR);
  const ctx = dial.getContext('2d');
  const pitch = 8.65;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, position, drag, glide;

  // Draw fractional ticks under the fixed needle, but only expose whole years.
  function draw(middle) {
    if (!width || middle === position) return;
    const tick = Math.round(middle), year = yearFor(tick);
    if (tick !== Math.round(position)) {
      root.setAttribute('aria-valuenow', year);
      root.setAttribute('aria-valuetext', fullYear(year));
    }
    position = middle;
    ctx.clearRect(0, 0, width, 44);
    ctx.textAlign = 'center';
    ctx.font = '11px -apple-system, system-ui, sans-serif';
    const span = Math.ceil(width / (2 * pitch));
    for (let i = Math.max(tick - span, 0); i <= Math.min(tick + span, numberOfSteps); i++) {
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
    if (width === root.clientWidth) return;
    interrupt();
    width = root.clientWidth;
    position = undefined;
    if (!width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    dial.width = Math.round(width * dpr);
    dial.height = Math.round(44 * dpr);
    ctx.scale(dial.width / width, dial.height / 44);
    draw(+slider.value);
  }
  function select(index, moving = false) {
    const next = clamp(Math.round(index), 0, numberOfSteps);
    draw(moving ? index : next);
    if (next === +slider.value) return;
    slider.value = next;
    slider.dispatchEvent(new CustomEvent('input', { bubbles: true, detail: { rulerMoving: moving } }));
  }
  function commit() {
    draw(+slider.value);
    slider.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function interrupt() {
    if (!glide && !drag) return false;
    if (glide) cancelAnimationFrame(glide.frame);
    glide = drag = null;
    commit();
    return true;
  }
  function move(e) {
    const dx = drag.x - e.clientX;
    if (!dx || (!drag.moved && Math.abs(dx) < 4)) return;
    drag.moved = true;
    const samples = drag.samples;
    // Only the last stroke matters. A short reversal should brake a long flick.
    if (dx * drag.direction < 0) samples.splice(0, samples.length - 1);
    drag.direction = dx;
    drag.x = e.clientX;
    samples.push({ x: drag.x, time: e.timeStamp });
    while (samples.length > 2 && e.timeStamp - samples[1].time >= 65) samples.shift();
    drag.index = clamp(drag.index + dx / pitch, 0, numberOfSteps);
    select(drag.index, true);
  }
  function releaseSpeed(samples, time) {
    const first = samples[0], last = samples[samples.length - 1];
    const dt = last.time - first.time, dx = first.x - last.x;
    const pause = time - last.time;
    // Ignore jitter, one-tick corrections, held fingers and invalid timestamps.
    if (dt < 6 || Math.abs(dx) < 12 || pause >= 75) return 0;
    return clamp(dx / dt, -5, 5) * clamp((75 - pause) / 55, 0, 1);
  }
  function coast(start, velocity) {
    // Project recent velocity (CSS px/ms) onto the nearest tick. Ease into
    // coasting above a slow drag, with longer travel for a stronger throw.
    const speed = Math.abs(velocity);
    const travel = Math.min(450, 120 + 110 * speed) * clamp((speed - .3) / .45, 0, 1);
    const end = clamp(Math.round(start + velocity * travel / pitch), 0, numberOfSteps);
    const distance = end - start;
    if (reduced.matches || Math.abs(distance) < .01) {
      select(reduced.matches ? start : end);
      commit();
      return;
    }
    // Cubic ease-out starts at release velocity and ends at zero, independent
    // of frame rate. Shorten the animation when an endpoint cuts travel short.
    const duration = travel ? clamp(3 * Math.abs(distance) * pitch / speed, 70, 1350) : 85;
    const began = performance.now();
    function frame(now) {
      const t = clamp((now - began) / duration, 0, 1);
      if (t < 1) {
        select(start + distance * (1 - (1 - t) ** 3), true);
        glide.frame = requestAnimationFrame(frame);
      } else {
        glide = null;
        select(end);
        commit();
      }
    }
    glide = { frame: requestAnimationFrame(frame) };
  }
  root.addEventListener('pointerdown', e => {
    if (drag || !e.isPrimary || e.button !== 0) return;
    const braking = interrupt();
    stopPlaying();
    root.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, index: +slider.value, direction: 0,
      samples: [{ x: e.clientX, time: e.timeStamp }], braking, moved: false };
  });
  root.addEventListener('pointermove', e => {
    if (drag?.id === e.pointerId) move(e);
  });
  function finish(e) {
    if (drag?.id !== e.pointerId) return;
    if (e.type !== 'pointerup') { interrupt(); return; }
    move(e);
    const stroke = drag;
    drag = null;
    if (stroke.moved) {
      coast(stroke.index, releaseSpeed(stroke.samples, e.timeStamp));
    } else if (!stroke.braking) {
      const offset = e.clientX - root.getBoundingClientRect().left - width / 2;
      select(stroke.index + offset / pitch);
      commit();
    }
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) root.addEventListener(type, finish);
  root.addEventListener('keydown', e => {
    interrupt();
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
  // A new interaction takes priority, including keyboard-activated controls.
  for (const type of ['pointerdown','click','keydown']) {
    document.addEventListener(type, e => {
      if (glide && !root.contains(e.target)) interrupt();
    }, true);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) interrupt(); });
  atlasHandheld.addEventListener('change', interrupt);
  globalThis.syncAtlasRuler = year => {
    const index = indexFor(year);
    if ((glide || drag) && index === Math.round(position)) return;
    if (glide) cancelAnimationFrame(glide.frame);
    glide = drag = null;
    draw(index);
  };
  new ResizeObserver(resize).observe(root);
  resize();
}
