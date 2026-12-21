const atlasHandheld = matchMedia('(max-width: 680px), (max-width: 950px) and (max-height: 480px)');
function atlasStartView() {
  if (!atlasHandheld.matches) return [105.5,35.7,1];
  const {width,height} = document.getElementById('map-canvas').getBoundingClientRect();
  const zoom = Math.min(2.66,Math.max(1.25,(height-78)/Math.max(1,width)*1.9));
  return [112.5,34.5,zoom];
}
// Draw straight into the map canvas. No images, fonts, or extra requests.
function paintOpeningMap(data) {
  const canvas=document.getElementById('map-canvas'), ctx=canvas.getContext('2d');
  function shape(rings) {
    const path=new Path2D();
    for(const ring of rings) appendLine(path,decode(ring,10),true);
    return path;
  }
  const land=shape(data.land), lakes=shape(data.lakes);
  const states=data.features.map(([name,role,anchor,area,color,rings])=>
    ({name,role,anchor,area,color,path:shape(rings)}));
  const labels=states.filter(f=>f.anchor).sort((a,b)=>(b.role>0)-(a.role>0)||b.area-a.area);
  function paint() {
    const {width:w,height:h}=canvas.getBoundingClientRect();
    if(!w || !h) return;
    const dpr=Math.min(devicePixelRatio||1,2);
    const [centerX,centerY,zoom]=atlasStartView();
    const scale=Math.min(w/52.4,h/32.8)*zoom, sx=scale*.82;
    canvas.width=Math.round(w*dpr);
    canvas.height=Math.round(h*dpr);
    ctx.scale(dpr,dpr);
    ctx.fillStyle='#e2ece9';
    ctx.fillRect(0,0,w,h);
    ctx.save();
    ctx.translate(w/2-centerX*sx,h/2+centerY*scale);
    ctx.scale(sx,scale);
    ctx.lineJoin='round';
    ctx.fillStyle='#ebe8d8';
    ctx.strokeStyle='#a7b5a7';
    ctx.lineWidth=.7/scale;
    ctx.fill(land,'evenodd');
    ctx.stroke(land);
    for(const {path,role,color} of states) {
      ctx.fillStyle=color;
      ctx.fill(path,'evenodd');
      ctx.lineWidth=(role?1.05:.78)/scale;
      ctx.strokeStyle=role?'#555c50b5':'#68766586';
      ctx.stroke(path);
    }
    ctx.fillStyle='#e2ece9';
    ctx.fill(lakes,'evenodd');
    ctx.restore();
    const boxes=[],wide=w>570;
    ctx.textBaseline='middle';
    ctx.textAlign='center';
    ctx.lineWidth=wide?3:2;
    ctx.strokeStyle='#fff9e5a6';
    ctx.lineJoin='round';
    for(const {name,role,anchor:[lon,lat],area} of labels) {
      if(area<(wide?1.4:role?4.5:32)) continue;
      const x=w/2+(lon-centerX)*sx, y=h/2-(lat-centerY)*scale;
      const size=!role?(wide?14:11):area<20?(wide?15:12):(wide?21:15);
      ctx.font='700 '+size+'px "Songti SC","Noto Serif CJK SC",SimSun,serif';
      const r=ctx.measureText(name).width/2+5;
      if(x<r+7 || x>w-r-7 || y<16 || y>h-16 || (y<54 && x<230) ||
        boxes.some(([a,b,c])=>Math.abs(a-x)<r+c && Math.abs(b-y)<size+3)) continue;
      boxes.push([x,y,r]);
      ctx.fillStyle=role?'#2e3e33':'#576353';
      ctx.strokeText(name,x,y);
      ctx.fillText(name,x,y);
    }
  }
  paint();
  const observer=new ResizeObserver(paint);
  observer.observe(canvas);
  performance.mark?.('atlas-opening-map');
  return {land,lakes,observer};
}
