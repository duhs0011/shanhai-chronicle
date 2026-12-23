// Keep the original city list and event directory available from their own controls.
function initMobileLookup() {
  const trigger = $('m-search');
  const dialog = create('dialog');
  dialog.id = 'm-lookup';
  dialog.setAttribute('aria-label', '搜索城市和历史事件');
  dialog.innerHTML = `
    <header>
      <label>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
        <input type="search" id="m-query" autofocus autocomplete="off" enterkeyhint="search"
          placeholder="城市、事件、人物或年份" aria-label="城市、事件、人物或年份">
      </label>
      <button type="button">取消</button>
    </header>
    <div id="m-matches"></div>
    <span class="sr-only" role="status"></span>`;
  document.body.append(dialog);
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', dialog.id);
  const input = $('m-query'), matches = $('m-matches');
  const status = dialog.querySelector('[role=status]');
  const viewport = window.visualViewport;
  function fitKeyboard() {
    if (viewport) dialog.style.setProperty('--lookup-height', viewport.height + 'px');
  }
  dialog.onclose = () => viewport?.removeEventListener('resize', fitKeyboard);
  dialog.querySelector('header button').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
  function cityRow(city) {
    const row = create('button', 'lookup-row', city.fullName);
    const detail = citySearchDetail(city,input.value);
    if (detail) row.append(create('small', '', detail));
    row.onclick = () => {
      dialog.close();
      revealHistoricMatch(city,input.value);
      showModernCities(true);
      Object.assign(view, {lon:city.lon, lat:city.lat});
      selectModernCity(city);
    };
    return row;
  }
  function eventRow(entry) {
    const {event} = entry;
    const row = create('button', 'lookup-row');
    row.append(create('time', '', shortYear(event.year)), create('span', '', event.title),
      create('small', '', event.place[0]));
    row.onclick = () => {
      dialog.close();
      if (state.selectedCity) selectModernCity(null);
      window.chronicle.visit(entry, true);
    };
    return row;
  }
  function group(label, items, makeRow, initial) {
    if (!items.length) return;
    const section = create('section');
    section.append(create('h3', '', label + ' · ' + items.length));
    const more = create('button', 'lookup-more');
    section.append(more);
    let position = 0;
    function add(count) {
      const page = items.slice(position, position + count).map(makeRow);
      more.before(...page);
      position += page.length;
      more.hidden = position === items.length;
      more.textContent = '查看更多' + label;
      if (position > initial) page[0].focus({preventScroll:true});
    }
    more.onclick = () => add(25);
    add(initial);
    matches.append(section);
  }
  function render() {
    if (!dialog.open) return;
    const q = input.value.trim();
    matches.replaceChildren();
    matches.scrollTop = 0;
    if (!q) {
      const examples = create('div', 'lookup-examples');
      for (const value of ['杭州','靖康之变','秦始皇','前221年']) {
        const button = create('button', '', value);
        button.onclick = () => { input.value = value; render(); };
        examples.append(button);
      }
      matches.append(examples);
    }
    const ready = typeof cities !== 'undefined';
    const places = ready && q ? searchModernCities(cities, q) : [];
    const events = window.chronicle?.search(q || shortYear(state.year)) || [];
    group('城市', places, cityRow, 4);
    group(q ? '历史事件' : shortYear(state.year) + '大事', events, eventRow, 12);
    const waiting = !ready || !window.chronicle;
    const failed = (!ready && !toolsLoading) || (!window.chronicle && !indexRequest);
    const count = places.length + ' 个城市，' + events.length + ' 个事件';
    const note = failed ? '部分数据未能载入' : waiting ? '正在载入…' :
      (!places.length && !events.length ? (q ? '没有匹配结果，试试其他名称或年份' : '可输入城市、事件、人物或年份') : '');
    status.textContent = note || count;
    if (note) matches.append(create('p', '', note));
    if (failed) {
      const retry = create('button', 'lookup-more', '重新加载');
      retry.onclick = refresh;
      matches.append(retry);
    }
  }
  function refresh() {
    // Retry failed optional data independently. Keep the available category searchable.
    if (!window.chronicle) loadDirectory();
    if (typeof cities === 'undefined') loadMapTools();
    for (const script of document.scripts) {
      if ((!window.chronicle && script.src.endsWith(storyIndexURL)) ||
          (typeof cities === 'undefined' && script.src.endsWith(toolsURL))) {
        script.addEventListener('load', render, {once:true});
        script.addEventListener('error', render, {once:true});
      }
    }
    render();
  }
  trigger.addEventListener('click', () => {
    stopPlaying();
    input.value = '';
    fitKeyboard();
    viewport?.addEventListener('resize', fitKeyboard);
    dialog.showModal();
    input.focus({preventScroll:true});
    refresh();
  });
  input.oninput = e => { if (!e.isComposing) render(); };
  input.oncompositionend = render;
  dialog.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter' && e.target === input) {
      e.preventDefault();
      if (input.value.trim()) matches.querySelector('.lookup-row')?.click();
    }
    if (!['ArrowDown','ArrowUp'].includes(e.key)) return;
    const buttons = [input, ...matches.querySelectorAll('button:not([hidden])')];
    const pos = buttons.indexOf(e.target);
    if (pos < 0) return;
    e.preventDefault();
    buttons[pos + (e.key === 'ArrowDown' ? 1 : -1)]?.focus();
  });
}
