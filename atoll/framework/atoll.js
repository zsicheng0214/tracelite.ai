'use strict';

// The artwork is computed locally. Project a rippled torus and its orbit onto
// an inclined plane. Cache the mesh so that motion only repaints the tracers.
(() => {
  const canvas = document.getElementById('reef');
  if (!canvas.getContext('2d')) return;
  const { sin, cos, PI } = Math, tau = PI * 2;
  const staticLayer = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const pen = staticLayer.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const W = 740, H = 540, cx = 375, cy = 275;
  let night, visible = true, frame = 0;
  staticLayer.width = canvas.width;
  staticLayer.height = canvas.height;
  for (const c of [pen,ctx]) c.scale(canvas.width / W, canvas.height / H);

  function project(a, r, z) {
    const x = r * cos(a), y = r * sin(a) * 0.49 - z;
    return [cx + x * 0.977 + y * 0.211, cy + y * 0.977 - x * 0.211];
  }
  function mesh(a, t) {
    const ripple = 9*cos(3*a + 0.8) + 6*sin(5*a - 0.5) + 3*sin(7*a + 2*t);
    const r = 178 + 81*cos(t) + ripple + 10*sin(2*a + 1.2*t);
    const z = 76*sin(t) + 23*sin(3*a - 1.5*cos(t)) + 11*sin(5*a - 1.3*t) + 10*cos(2*a+t);
    return project(a, r, z);
  }
  function curve(point, width, color, from = 0, to = tau, n = 260) {
    pen.beginPath();
    for (let i=0; i<=n; i++) pen.lineTo(...point(from + (to-from)*i/n));
    pen.strokeStyle = color;
    pen.lineWidth = width;
    pen.stroke();
  }
  function dot(c, x, y, size, color) {
    c.fillStyle = color;
    c.beginPath(); c.arc(x,y,size,0,tau); c.fill();
  }
  function paint() {
    night = document.documentElement.dataset.theme === 'dark';
    pen.clearRect(0,0,W,H);
    pen.save();
    pen.translate(cx + 18,cy + 87);
    pen.rotate(-.208);
    pen.scale(1,.44);
    const shade = pen.createRadialGradient(0,0,0,0,0,291);
    shade.addColorStop(0,'#22d4b900');
    shade.addColorStop(.61,night ? '#23b6e12e':'#0893d21f');
    shade.addColorStop(1,'#0f8bc300');
    dot(pen,0,0,291,shade);
    pen.restore();
    pen.save();
    for (const r of [77,289,322,346]) {
      pen.setLineDash(r === 346 || r === 77 ? [2,6] : []);
      curve(a => project(a,r,0),1,r === 322 ? '#199aaf54':'#219aaf32');
    }
    pen.restore();
    for (let i=0;i<120;i++) {
      const a=i*tau/120;
      curve(r=>project(a,r,0),1,'#358fad4d',321,i%5===0?330:325,1);
    }
    for (let i=0; i<145;i++) {
      const a=i*1.37;
      const [x,y]=project(a,285+50*sin(i*2.197),105*cos(i*3.01));
      dot(pen,x,y,i%9 ? .87:1.65,i%3 ? '#1c94c359':'#08b99575');
    }
    // Draw the far side first. Each strip has two sets of contour lines.
    const count=116;
    for (const side of [-1,1]) {
      const a0=side<0 ? PI : 0;
      for (let k=0;k<=count;k++) {
        const t=-PI/2 + PI*k/count;
        for (const dir of [-1,1]) {
          const s = dir===1 ? t : PI-t;
          const tint = pen.createLinearGradient(130,125,570,410);
          const colors = night ? ['#1decd4','#18c7d0','#36a8ff','#567aff'] :
                                 ['#01bf9c','#00b6b2','#008fd5','#2757ce'];
          colors.forEach((c,i) => tint.addColorStop(i/3,c));
          const line = a => mesh(a,s);
          pen.globalAlpha=(dir===side ? .66:.29) * (k%8===0 ? 1 : .85);
          curve(line,k%8===0 ? 1.42:.83,tint,a0,a0+PI,208);
        }
      }
    }
    for(let i=0;i<210;i++){
      const a=i*tau/210;
      pen.globalAlpha=i%7===0?.38:.19;
      curve(t=>mesh(a,t),i%7===0?.88:.61,a>PI?'#009f98':'#1477bf',0,tau,96);
    }
    pen.globalAlpha=1;
    for (const a of [.04,.64,1.65,2.42,3.33,4.15,5.2]) {
      const [x,y]=project(a,322,0);
      dot(pen,x,y,6.8,night?'#203848':'#fff');
      dot(pen,x,y,4.8,a>PI?'#01b599':'#168cc9');
    }
    draw(0);
  }
  function draw(ms) {
    ctx.clearRect(0,0,W,H);
    ctx.drawImage(staticLayer,0,0,W,H);
    for (const phase of [0,PI]) {
      const p = phase + ms*.00018;
      const [x,y] = project(p,289,0);
      const color = phase ? '#1a94da' : '#02beac';
      for(let j=0;j<42;j++){
        const xy=project(p-.007*j,289,0);
        ctx.globalAlpha=.75*(1-j/42);
        dot(ctx,xy[0],xy[1],1.4,color);
      }
      ctx.globalAlpha=1;
      dot(ctx,x,y,11,color+'22');
      dot(ctx,x,y,5.8,night?'#0b1622':'#ffffff');
      dot(ctx,x,y,4.3,color);
    }
  }
  let last=0;
  function tick(ms) {
    if(ms-last>42){draw(ms); last=ms;}
    frame=requestAnimationFrame(tick);
  }
  function update(){
    cancelAnimationFrame(frame);
    if (!motion.matches && visible && !document.hidden) frame=requestAnimationFrame(tick);
  }
  paint();
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();}).observe(canvas);
  motion.addEventListener('change',update);
  document.addEventListener('visibilitychange',update);
})();
