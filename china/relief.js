// Decorative ink wash only. Geographic outlines and water use the atlas paths.
window.atlasRelief = (() => {
  const colors = new Map(Object.entries({
    '金':'#e9bfa9','南宋':'#b6ceba','北宋':'#b9ceaf','辽':'#ddba94',
    '大理':'#d2c3d3','西夏':'#eed5a0','蒙古诸部':'#dedec6','高丽':'#e1d9c4',
    '秦':'#d3b08c','齐':'#a6c5cb','楚':'#aecab0','赵':'#dbab9a',
    '燕':'#dbd7ad','韩':'#e5c38b','魏':'#c7b3cd','越':'#a6c8be'
  }));
  let pattern;
  function inkTile() {
    const tile = document.createElement('canvas');
    const side = 352;
    tile.width = tile.height = side * 2;
    const c = tile.getContext('2d');
    if (!c) return null;
    c.scale(2,2);
    let seed = 403;
    const random = () => (seed = Math.imul(seed,1664525) + 1013904223 >>> 0) / 4294967296;
    // One repeatable tile. Broken ridgelines soften into mist at their bases.
    for (let k=0;k<34;k++) {
      const x = random()*side, y = random()*side;
      const w = 75 + random()*98, h = w*(.105+random()*.13);
      const ridge = [0];
      function subdivide(a,b,step) {
        if (step < 1.7) { ridge.push(b); return; }
        const m = Math.max(0,(a+b)/2 + (random()-.5)*step*.86);
        subdivide(a,m,step*.59);
        subdivide(m,b,step*.59);
      }
      subdivide(0,h,h);
      subdivide(h,0,h);
      const dx = w/(ridge.length-1);
      const wash = c.createLinearGradient(0,-h,0,0);
      wash.addColorStop(0,'#27372616');
      wash.addColorStop(1,'#27372600');
      const line = new Path2D(), shade = new Path2D(), light = new Path2D();
      line.moveTo(0,0);
      for (let i=1;i<ridge.length;i++) {
        const z = ridge[i], u = dx*i;
        line.lineTo(u,-z);
        const p = z>ridge[i-1] ? light : shade;
        p.moveTo(u-dx,-ridge[i-1]);
        p.lineTo(u,-z);
        p.lineTo(u + (u-w/2)*.51,0);
      }
      for (const left of x+1.26*w>side ? [x,x-side] : x<w*.26 ? [x,x+side] : [x]) {
        for (const top of y<h*1.75 ? [y,y+side] : [y]) {
          c.save();
          c.translate(left,top);
          c.fillStyle = wash;
          c.fill(line);
          c.fill(shade);
          c.fillStyle = '#fffceb13';
          c.fill(light);
          c.lineWidth = .55;
          c.strokeStyle = '#34432c18';
          c.stroke(line);
          c.globalAlpha = .45;
          c.scale(.96,.9); c.translate(w*.02,1);
          c.stroke(line);
          c.restore();
        }
      }
    }
    return tile;
  }
  return {
    color: (name,base) => colors.get(name) || base,
    draw(ctx,view,land) {
      // Keep the wash registered with the map. Fade it out at street scale.
      if (view.scale >= 44) return;
      if (pattern === undefined) {
        const tile = inkTile();
        pattern = tile && ctx.createPattern(tile,'repeat');
        pattern?.setTransform?.({a:1/32.8,b:0,c:0,d:1/40,e:0,f:0});
      }
      if (!pattern?.setTransform) return;
      ctx.save();
      ctx.globalAlpha *= Math.min(1,(44-view.scale)/16);
      ctx.fillStyle = pattern;
      ctx.fill(land,'evenodd');
      ctx.restore();
    }
  };
})();
