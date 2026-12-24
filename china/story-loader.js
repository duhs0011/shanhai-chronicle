// The map, article and first eight steps can run without the full catalogue.
let installDirectory, indexReadyForPanel=false, indexRequest;
let pendingAdvance;
function missingEventStep(direction) {
  if (window.chronicle || state.cityMode ||
      (storyLink.get('story')==='0' && storyLink.get('events')!=='1')) return false;
  const year = yearPending ? targetYear : state.year;
  return year>openingStories.at(-1).year || (direction>0 && year===openingStories.at(-1).year);
}
function waitForStories(direction, auto) {
  if (!missingEventStep(direction)) return false;
  const ticket=yearRequest, timer=state.timer;
  pendingAdvance=()=>{
    if (ticket!==yearRequest || state.cityMode || (auto && state.timer!==timer)) return;
    if (auto) advancePlayback(timer);
    else step(direction);
  };
  document.getElementById('tools-status').textContent='正在载入事件目录…';
  loadDirectory();
  return true;
}
const storyReload = document.getElementById('story-reload');
storyReload.onclick=loadDirectory;
function loadDirectory() {
  if(indexRequest || indexReadyForPanel) return;
  storyReload.hidden=true;
  storyReload.previousElementSibling.textContent='正在载入历史事件…';
  const script=indexRequest=document.createElement('script');
  script.src=storyIndexURL;
  script.integrity=storyIndexDigest;
  script.fetchPriority='low';
  script.onload=()=>{
    indexReadyForPanel=true;
    installDirectory?.();
  };
  script.onerror=()=>{
    script.remove();
    indexRequest=null;
    storyReload.previousElementSibling.textContent='历史事件加载失败';
    storyReload.hidden=false;
    pendingStoryButton?.removeAttribute('aria-busy');
    if(pendingAdvance || pendingStoryButton) document.getElementById('tools-status').textContent='事件目录加载失败，点原按钮重试';
    if(pendingAdvance) {
      pendingAdvance=null;
      stopPlaying();
    }
  };
  document.head.append(script);
}
loadDirectory();
