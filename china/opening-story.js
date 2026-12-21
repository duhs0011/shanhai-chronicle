// The opening stories arrive with the panel, while the canvas and the rest of
// the event index are still streaming. Use the same elements for both passes.
const storyParams = new URLSearchParams(location.hash.slice(1));
const storyLink = storyParams.has('year') || storyParams.has('chapter') || storyParams.has('events')
  ? storyParams : new URLSearchParams(location.search);
const storyPinsDefault = !storyLink.has('year') && !storyLink.has('events') &&
  !storyLink.has('chapter') && storyLink.get('story')!=='0';
const openingYear = Number(storyLink.get('year')) || openingStories[0].year;
let selectedOpeningYear, openingJump, activeOpeningStory;
function useOpeningControl(button) {
  if(button.id!=='event-next' || !activeOpeningStory) return false;
  const target=activeOpeningStory.next?.[0];
  if(!openingStories.some(e=>e.year===target)) return false;
  if(openingJump) openingJump(target);
  else {
    selectedOpeningYear=String(target);
    showOpeningStory(target);
  }
  return true;
}
function showStoryHeading(event, chapter, index, total, era, date, next) {
  const el = id => document.getElementById(id);
  const pad = n => String(n).padStart(2,'0');
  el('chapter-name').textContent = chapter;
  el('chapter-count').textContent = pad(index+1)+' / '+pad(total);
  el('event-year').textContent = date;
  el('event-time').textContent = event.time || era;
  el('event-card').classList.toggle('long-title',event.title.length>7);
  el('event-title').textContent = event.title;
  el('event-place').lastElementChild.textContent = event.place[0]+' · '+event.place[1];
  el('event-people').replaceChildren(...event.people.map(([name,role])=>{
    const person=document.createElement('span'), b=document.createElement('b');
    b.textContent=name;
    person.append(b,role);
    return person;
  }));
  const label=next ? (next[0]<0?'前':'')+Math.abs(next[0])+'年 · '+next[1] : '浏览其他章节';
  el('event-next').firstElementChild.textContent=label;
  el('event-next').setAttribute('aria-label',next?'本章下一事件，'+label:label);
}
function showOpeningStory(year) {
  const el = id => document.getElementById(id);
  const event = activeOpeningStory = openingStories.find(e=>e.year===year);
  el('chronicle').hidden = !event || storyLink.get('story')==='0';
  if(el('chronicle').hidden) return;
  el('chronicle').classList.add('has-event','open');
  el('event-card').hidden=false;
  showStoryHeading(event,event.chapter,event.index,event.total,'战国','公元前 '+(-year)+' 年',event.next);
  el('event-cause').textContent=event.cause;
  el('event-outcome').textContent=event.outcome;
}
showOpeningStory(openingYear);
performance.mark?.('atlas-opening-story');
