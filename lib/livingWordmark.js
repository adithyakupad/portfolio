// Canvas wordmark: sampled letter silhouettes and biological line art.
export function mountLivingWordmark(canvas,button) {
    const ctx=canvas.getContext('2d');
    const mask=document.createElement('canvas'),m=mask.getContext('2d',{willReadFrequently:true});
    if(!ctx||!m)return null;
    let dark=document.documentElement.dataset.theme==='dark';
    let W=600,H=240,ratio=1,shape='neuron',mode='word',raf=0,points=[],wordPoints=[],artPoints=[],busy=false,queued=false,idleTimer=0,generation=0,cycleIndex=0;
    let pointerRaf=0,visible=true,disposed=false;
    const pointer={x:0,y:0,targetX:0,targetY:0,strength:0,targetStrength:0,lastMove:-Infinity,windX:0,windY:0};
    const grains=new Map();
    let grainMotion=0;
    const cycle=["word","neuron","dna","cell"];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    // A quiet rare alternate form, rolled only on arrival or reformation.
    let rareWord=Math.random()<.25, burstStart=-Infinity,burstPlayed=false;
    const burstDuration=1650;
    const chars='.:+*#%@';
    const bases='ACGTGACCTAGTTCGAGCTAACGTA';
    const complement={A:'T',T:'A',C:'G',G:'C'};
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    const rand=i=>{const n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
    const color=()=>dark?'#b51630':'#9d1830';
    const brightColor=()=>dark?'#e05261':'#b82b43';
    const accentColor=()=>dark?'#f4f2ec':'#292522';
    function typography(c){
      c.save();
      const family='"Helvetica Neue", Helvetica, Arial, sans-serif';
      c.font='700 100px '+family;
      const metric=c.measureText('adithya');
      // Rotate just the word silhouette in the tall desktop margin; biological art stays upright.
      const vertical=H>W;
      const span=vertical?H:W, cross=vertical?W:H;
      const size=Math.min(span*(vertical?.90:.95)/(metric.width/100),cross*.72);
      c.font='700 '+size+'px '+family;
      c.textAlign='center';c.textBaseline='alphabetic';
      const bounds=c.measureText('adithya');
      // Center the entire silhouette, including the tall flame and y descender.
      const base=(size*1.11-(bounds.actualBoundingBoxDescent||size*.2))/2;
      c.translate(W/2,H/2);if(vertical)c.rotate(-Math.PI/2);c.transform(1,0,-.105,1,0,0);
      c.fillText('adithya',0,base);
      // One decisive, two-tongued flame replaces the i dot. Its shape
      // is integrated into the mask, so every part is built out of ASCII.
      const left=-bounds.width/2;
      const iWidth=c.measureText('i').width;
      const ix=left+c.measureText('ad').width+iWidth/2;
      c.clearRect(ix-iWidth*.49,base-size*1.03,iWidth*.98,size*.474);
      const f=size*.159, fx=ix+f*.13, fy=base-size*.77;
      c.beginPath();
      c.moveTo(fx,fy+f*1.12);
      c.bezierCurveTo(fx-f*1.06,fy+f*1.14,fx-f*1.51,fy+f*.21,fx-f*.94,fy-f*.70);
      c.bezierCurveTo(fx-f*.81,fy-f*.28,fx-f*.53,fy-f*.16,fx-f*.36,fy-f*.42);
      c.bezierCurveTo(fx-f*.04,fy-f*.88,fx-f*.02,fy-f*1.38,fx+f*.13,fy-f*2.03);
      c.bezierCurveTo(fx+f*.87,fy-f*1.34,fx+f*1.48,fy-f*.60,fx+f*1.24,fy+f*.23);
      c.bezierCurveTo(fx+f*1.10,fy+f*.86,fx+f*.67,fy+f*1.16,fx,fy+f*1.12);
      c.closePath();c.fill();
      // A sharply defined inner tongue, with a clean negative-space edge.
      c.save();c.globalCompositeOperation='destination-out';
      c.beginPath();
      c.moveTo(fx+f*.02,fy+f*.94);
      c.bezierCurveTo(fx-f*.49,fy+f*.92,fx-f*.57,fy+f*.43,fx-f*.08,fy-f*.12);
      c.bezierCurveTo(fx-f*.04,fy+f*.25,fx+f*.17,fy+f*.29,fx+f*.35,fy+f*.02);
      c.bezierCurveTo(fx+f*.73,fy+f*.51,fx+f*.55,fy+f*.95,fx+f*.02,fy+f*.94);
      c.closePath();c.fill();c.restore();
      c.restore();
    }
    function art(c,name){
      c.save();c.translate(W/2,H/2);
      const scale=Math.min(W/(H>W?510:540),H/285);c.scale(scale,scale);
      c.lineCap='round';c.lineJoin='round';c.strokeStyle='white';c.fillStyle='white';
      const path=(p,width=3)=>{c.lineWidth=width;c.beginPath();p(c);c.stroke()};
      const ellipse=(x,y,rx,ry,width=3)=>path(p=>p.ellipse(x,y,rx,ry,0,0,Math.PI*2),width);
      if(name==='dna'){
        for(let j=0;j<2;j++){
          path(p=>{for(let x=-234;x<=234;x+=2){const y=79*Math.sin(x/53+j*Math.PI);x===-234?p.moveTo(x,y):p.lineTo(x,y)}},8);
        }
        for(let x=-224;x<=224;x+=17){const y=79*Math.sin(x/53);path(p=>{p.moveTo(x,y);p.lineTo(x,-y)},4)}
      }else if(name==='cell'){
        for(let k=0;k<2;k++){
          path(p=>{for(let i=0;i<=260;i++){let a=i/260*Math.PI*2,r=1+.045*Math.sin(5*a)+.025*Math.cos(9*a);let x=Math.cos(a)*r*(193-k*8),y=Math.sin(a)*r*(115-k*7);i?p.lineTo(x,y):p.moveTo(x,y)}p.closePath()},k?2.5:5)
        }
        ellipse(-34,-6,48,44,5);ellipse(-37,-7,16,14,5);
        c.globalAlpha=.37;for(let i=0;i<35;i++){const a=rand(i+700)*Math.PI*2,r=rand(i+930)*36;c.beginPath();c.arc(-34+Math.cos(a)*r,-6+Math.sin(a)*r,2,0,7);c.fill()}c.globalAlpha=1;
        for(const [x,y,a] of [[81,-59,.4],[-124,35,-.75],[79,65,-.5]]){
          c.save();c.translate(x,y);c.rotate(a);ellipse(0,0,31,15,4.5);
          path(p=>{p.moveTo(-25,0);for(let i=-20;i<=20;i+=6)p.lineTo(i,(Math.round(i/6)%2===0?1:-1)*8)},3);c.restore()
        }
        // Endoplasmic reticulum around the nucleus.
        for(let i=0;i<3;i++){
          const r=57+i*8;
          path(p=>{p.ellipse(-34,-6,r,r*.85,0,-2.8,-.65)},3);
          path(p=>{p.ellipse(-34,-6,r,r*.85,0,.75,2.3)},3);
        }
        // Golgi stack and vesicles.
        for(let i=0;i<4;i++)path(p=>{p.moveTo(58+i*4,-17+i*10);p.bezierCurveTo(84+i*6,-30+i*10,118+i*3,-20+i*9,129+i*2,-2+i*8)},3.6);
        for(const [x,y,r] of [[145,22,7],[134,49,5],[-143,-29,8],[18,79,6]])ellipse(x,y,r,r,3);
        c.globalAlpha=.48;
        for(let i=0;i<130;i++){let x=(rand(i+50)-.5)*340,y=(rand(i+250)-.5)*190;if(x*x/177**2+y*y/104**2<1&&((x+34)**2+(y+6)**2)>3000){c.beginPath();c.arc(x,y,1.5,0,7);c.fill()}}c.globalAlpha=1;
      }else{
        path(p=>{p.moveTo(-85,-32);p.bezierCurveTo(-69,-55,-22,-47,-15,-16);p.bezierCurveTo(5,15,-12,41,-51,45);p.bezierCurveTo(-92,50,-109,16,-85,-32);p.closePath()},9);
        ellipse(-52,1,18,15,4);
        c.globalAlpha=.40; for(let i=0;i<35;i++){let a=rand(i+32)*6.283,r=rand(i+87)*30;c.beginPath();c.arc(-55+Math.cos(a)*r,Math.sin(a)*r,1.6,0,7);c.fill()} c.globalAlpha=1;
        const branches=[[-98,-22,-155,-51,-205,-84],[-72,-42,-92,-80,-116,-124],[-31,-39,-4,-83,21,-122],[-94,23,-149,55,-205,88],[-51,42,-77,84,-98,120],[-16,22,11,62,29,102]];
        for(let i=0;i<branches.length;i++){
          let [x,y,a,b,u,v]=branches[i];
          path(p=>{p.moveTo(x,y);p.quadraticCurveTo(a,b,u,v)},6);
          for(let j=0;j<2;j++){
            const t=.5+j*.27, bx=x+(u-x)*t,by=y+(v-y)*t;
            const sign=j?1:-1,ex=bx+(u-x)*.26+sign*24,ey=by+(v-y)*.26-sign*28;
            path(p=>{p.moveTo(bx,by);p.quadraticCurveTo((bx+ex)/2,ey,ex,ey)},3);
            path(p=>{p.moveTo(ex,ey);p.lineTo(ex+sign*17,ey-sign*9)},2);
          }
        }
        path(p=>{p.moveTo(-15,4);p.bezierCurveTo(47,-15,81,28,147,7);p.quadraticCurveTo(170,1,186,4)},6);
        for(let i=0;i<4;i++){
          let x=35+i*34,y=7+Math.sin(i*1.4)*7;
          ellipse(x,y,13,8,4);
        }
        for(let i=0;i<5;i++){
          let y=-55+i*28;
          path(p=>{p.moveTo(169,4);p.quadraticCurveTo(203,y/2,230,y)},3.5);
          c.beginPath();c.arc(230,y,4,0,7);c.fill();
        }
      }
      c.restore();
    }
    function sample(isWord){
      mask.width=W;mask.height=H;m.clearRect(0,0,W,H);m.fillStyle='white';
      if(isWord)typography(m);else art(m,shape);
      const d=m.getImageData(0,0,W,H).data;
      const dx=W<380?4.4:5.4,dy=W<380?6.6:8.2;const result=[];
      const at=(x,y)=>d[4*(clamp(Math.round(y),0,H-1)*W+clamp(Math.round(x),0,W-1))+3]/255;
      const scale=Math.min(W/(H>W?510:540),H/285);
      for(let y=dy/2;y<H;y+=dy)for(let x=dx/2;x<W;x+=dx){
        let sum=0,n=0;
        for(let oy=-3;oy<=3;oy++)for(let ox=-2;ox<=2;ox++){sum+=at(x+ox,y+oy);n++}
        const v=sum/n;if(v<.10)continue;
        let ch;
        const X=(x-W/2)/scale,Y=(y-H/2)/scale;
        if(isWord){
          const texture=['#','%','@','#','+','%'];
          ch=v>.64?texture[Math.floor(rand(Math.round(x)*11+Math.round(y)*17+generation*479)*texture.length)]:chars[Math.min(chars.length-1,Math.floor(v*chars.length))];
        }else if(shape==='dna'){
          const idx=clamp(Math.round((X+224)/17),0,Math.round(448/17));
          const base=bases[idx%bases.length], top=Math.sin(X/53)>=0;
          ch=(Y>=0)===top?base:complement[base];
        }else if(shape==='cell'){
          const rn=Math.hypot((X+34)/48,(Y+6)/44), rm=Math.hypot(X/193,Y/115);
          ch=rn<1.05?(rn<.38?'@':rn>.82?'O':'.'):rm>.86?(v>.44?'o':'.'):v>.66?'#':v>.35?'~':v>.20?'o':'.';
        }else{
          const r=Math.hypot(X+52,Y);
          if(r<48)ch=r<18?'@':v>.58?'#':'o';
          else if(X>205 && Math.abs(Y)>10)ch=v>.5?'o':'.';
          else if(X>20 && X<158 && Math.abs(Y)<22)ch=v>.40?'=':'-';
          else{
            const gh=Math.abs(at(x-3,y)-at(x+3,y)),gv=Math.abs(at(x,y-3)-at(x,y+3));
            ch=v>.68?'+':gh>gv*1.4?'|':gv>gh*1.4?'-':at(x-3,y-3)+at(x+3,y+3)>at(x-3,y+3)+at(x+3,y-3)?String.fromCharCode(92):'/';
          }
        }
        result.push({x,y,v,ch,rare:isWord&&rareWord,accent:rand(Math.round(x)*19+Math.round(y)*13+generation*127)>.86});
      }
      return result;
    }
    function clear(){grainMotion=0;ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,W,H)}
    function drawGlyph(p,alpha=1){
      ctx.globalAlpha=alpha*(.82+.18*(p.v??1));
      const tint=rand(Math.round(p.x)*31+Math.round(p.y)*17);
      ctx.fillStyle=p.accent?accentColor():p.rare?(dark?(tint>.78?'#ffe2a0':'#e2b553'):(tint>.78?'#b5791b':'#99620c')):tint>.78?brightColor():color();
      let x=p.x,y=p.y;
      // Each character has its own grain spring. The cursor is a gust,
      // not a radial repulsor: irregular impulses create a sand-like scatter.
      const key=p.key??(Math.round(x*10)*10000+Math.round(y*10));
      let g=grains.get(key);
      const radius=Math.min(78,H*.46);
      const influence=pointer.strength*Math.exp(-3*((x-pointer.x)**2+(y-pointer.y)**2)/(radius*radius));
      if(influence>.015||g){
        if(!g){g={x:0,y:0,vx:0,vy:0};grains.set(key,g)}
        const angle=rand(key+701)*Math.PI*2;
        const amplitude=34+rand(key+1321)*48;
        const tx=influence*(Math.cos(angle)*amplitude+pointer.windX*24);
        const ty=influence*(Math.sin(angle)*amplitude*.78+pointer.windY*20-5);
        g.vx=(g.vx+(tx-g.x)*.17)*.76;
        g.vy=(g.vy+(ty-g.y)*.17)*.76;
        g.x+=g.vx;g.y+=g.vy;
        x+=g.x;y+=g.y;
        const motion=Math.max(Math.abs(g.x),Math.abs(g.y),Math.abs(g.vx),Math.abs(g.vy));
        grainMotion=Math.max(grainMotion,motion);
        if(influence<.006&&motion<.09)grains.delete(key);
      }
      ctx.fillText(p.ch,x,y);ctx.globalAlpha=1;
    }
    function setupChars(){ctx.font='600 '+(W<380?7.2:9)+'px ui-monospace, SFMono-Regular, Consolas, monospace';ctx.textBaseline='middle';ctx.textAlign='center'}
    function startShinyBurst(){
      if(mode!=='word'||!rareWord||burstPlayed||reduced.matches)return;
      burstPlayed=true;burstStart=performance.now();
    }
    function drawShinyBurst(){
      const elapsed=performance.now()-burstStart;
      if(elapsed<0||elapsed>=burstDuration||mode!=='word'||reduced.matches||!wordPoints.length)return;
      ctx.save();ctx.font='600 '+(W<380?9:11)+'px ui-monospace, SFMono-Regular, Consolas, monospace';
      for(let i=0;i<42;i++){
        const p=wordPoints[Math.floor(rand(i+930)*wordPoints.length)];
        const t=clamp((elapsed-rand(i+89)*330)/(burstDuration-330),0,1);
        if(t<=0||t>=1)continue;
        const dir=rand(i+103)*Math.PI*2,dist=(12+rand(i+71)*45)*(1-(1-t)**2);
        ctx.globalAlpha=Math.sin(t*Math.PI)*.92;
        ctx.fillStyle=dark?(i%4===0?'#fff4c4':'#e2b553'):(i%4===0?'#b5791b':'#99620c');
        ctx.shadowColor=dark?'#f6c965':'#b5791b';ctx.shadowBlur=dark?7:2;
        ctx.fillText(i%3===0?'*':i%3===1?'+':'.',p.x+Math.cos(dir)*dist,p.y+Math.sin(dir)*dist);
      }
      ctx.restore();
    }
    function drawStatic(){clear();setupChars();(mode==='word'?wordPoints:artPoints).forEach(p=>drawGlyph(p));drawShinyBurst()}
    function matchParticles(from,target){
      // Each endpoint is unique. Extra particles fade gradually rather than
      // stacking on top of each other at the destination.
      const used=new Set(), result=[];
      const smaller=from.length<=target.length?from:target;
      const bigger=from.length<=target.length?target:from;
      const forward=from.length<=target.length;
      const nearest=(p,list,skip)=>{let best=-1,dist=Infinity;for(let i=0;i<list.length;i++){if(skip&&skip.has(i))continue;const d=(p.x-list[i].x)**2+(p.y-list[i].y)**2;if(d<dist){dist=d;best=i}}return best};
      for(const p of smaller){const j=nearest(p,bigger,used);if(j<0)continue;used.add(j);const q=bigger[j];result.push({a:forward?p:q,b:forward?q:p,enter:false,exit:false})}
      for(let j=0;j<bigger.length;j++){if(used.has(j))continue;const q=bigger[j],k=nearest(q,smaller),p=smaller[k]||q;result.push({a:forward?p:q,b:forward?q:p,enter:forward,exit:!forward})}
      return result;
    }
    function scheduleIdle(){
      clearTimeout(idleTimer);
      if(reduced.matches||disposed)return;
      idleTimer=window.setTimeout(()=>{
        if(document.hidden||busy||!visible){scheduleIdle();return}
        advance();
      },7000+Math.random()*6000);
    }
    function finish(){
      busy=false;grains.clear();button.removeAttribute('aria-busy');startShinyBurst();drawStatic();
      if(queued){queued=false;advance();}else scheduleIdle();
    }
    function advance(){
      if(disposed)return;
      if(busy){queued=true;return}
      cycleIndex=(cycleIndex+1)%cycle.length;
      const next=cycle[cycleIndex];
      if(next!=='word')shape=next;
      doMorph(next==='word'?'word':'art');
    }
    function doMorph(to,idle=false){
      if(busy||disposed)return;
      clearTimeout(idleTimer);cancelAnimationFrame(raf);grains.clear();burstStart=-Infinity;busy=true;button.setAttribute('aria-busy','true');
      const from=mode==='word'?wordPoints:artPoints.slice();
      generation++;
      if(to==='art')artPoints=sample(false);
      else {rareWord=Math.random()<1/8192;burstPlayed=false;wordPoints=sample(true)}
      const target=to==='word'?wordPoints:artPoints;
      points=matchParticles(from,target);
      mode=to;
      button.setAttribute('aria-label','Adithya Upadhyayula, show next wordmark representation');
      canvas.setAttribute('aria-label',to==='word'?(rareWord?'Rare golden Adithya wordmark formed from ASCII characters':'Adithya Upadhyayula’s wordmark formed entirely from ASCII characters'):'ASCII '+shape+' made from characters');
      if(reduced.matches){finish();return}
      const smooth=t=>t*t*t*(t*(t*6-15)+10);
      const start=performance.now(),length=idle?650:860;
      const frame=now=>{
        const t=clamp((now-start)/length,0,1);easePointer();clear();setupChars();
        for(let j=0;j<points.length;j++){
          const {a,b,enter,exit}=points[j];
          const delay=(rand(j+9)-.5)*.24 + ((a.x/W)-.5)*.22;
          const u=smooth(clamp(t+delay*Math.sin(Math.PI*t),0,1));
          const arc=Math.sin(u*Math.PI),dx=b.x-a.x,dy=b.y-a.y;
          const drift=(rand(j+61+generation*43)-.5)*(idle?35:30)*arc;
          const threshold=.32+.36*rand(j+37);
          const p={key:-j-1,x:a.x+dx*u-dy*.19*arc+drift,y:a.y+dy*u+dx*.17*arc+(rand(j+83+generation*31)-.5)*(idle?30:30)*arc,
            v:a.v+(b.v-a.v)*u,ch:u<threshold?a.ch:b.ch,accent:u<threshold?a.accent:b.accent,rare:u<threshold?a.rare:b.rare};
          let alpha=1;
          if(enter)alpha*=smooth(clamp(t/.65,0,1));
          if(exit)alpha*=1-smooth(clamp((t-.3)/.7,0,1));
          if(alpha>.001)drawGlyph(p,alpha);
        }
        if(t<1)raf=requestAnimationFrame(frame);else {finish();requestPointerFrame()}
      };raf=requestAnimationFrame(frame);
    }
    function resize(){
      const rect=canvas.getBoundingClientRect();if(rect.width<4)return;
      cancelAnimationFrame(raf);cancelAnimationFrame(pointerRaf);pointerRaf=0;busy=false;queued=false;grains.clear();button.removeAttribute('aria-busy');W=Math.round(rect.width);H=Math.round(rect.height);ratio=Math.min(devicePixelRatio||1,2);
      canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
      wordPoints=sample(true);artPoints=sample(false);if(mode==='word'&&rareWord)canvas.setAttribute('aria-label','Rare golden Adithya wordmark formed from ASCII characters');startShinyBurst();drawStatic();scheduleIdle();if(performance.now()-burstStart<burstDuration)requestPointerFrame();
    }

    function easePointer(){
      // A moving cursor stirs the grains; a stationary cursor lets them settle.
      if(performance.now()-pointer.lastMove>170)pointer.targetStrength=0;
      pointer.x+=(pointer.targetX-pointer.x)*.23;
      pointer.y+=(pointer.targetY-pointer.y)*.23;
      pointer.strength+=(pointer.targetStrength-pointer.strength)*.20;
      pointer.windX*=.91;pointer.windY*=.91;
      if(Math.abs(pointer.targetStrength-pointer.strength)<.005)pointer.strength=pointer.targetStrength;
    }
    function requestPointerFrame(){
      if(pointerRaf||disposed||reduced.matches)return;
      const step=()=>{
        pointerRaf=0;
        if(disposed||busy)return;
        easePointer();drawStatic();
        if(pointer.strength>.005||Math.abs(pointer.strength-pointer.targetStrength)>.005||grainMotion>.09||performance.now()-pointer.lastMove<190||performance.now()-burstStart<burstDuration)
          pointerRaf=requestAnimationFrame(step);
      };
      pointerRaf=requestAnimationFrame(step);
    }
    function move(event){
      if(event.pointerType==='touch'||reduced.matches)return;
      const rect=canvas.getBoundingClientRect();
      const nx=event.clientX-rect.left,ny=event.clientY-rect.top;
      if(performance.now()-pointer.lastMove<180){
        pointer.windX=clamp((nx-pointer.targetX)/12,-1.5,1.5);
        pointer.windY=clamp((ny-pointer.targetY)/12,-1.5,1.5);
      }else{pointer.windX=0;pointer.windY=0}
      pointer.targetX=nx;pointer.targetY=ny;pointer.lastMove=performance.now();
      if(pointer.strength<.01){pointer.x=nx;pointer.y=ny}
      pointer.targetStrength=1;requestPointerFrame();
    }
    function leave(){pointer.targetStrength=0;pointer.lastMove=-Infinity;requestPointerFrame()}
    function syncTheme(){dark=document.documentElement.dataset.theme==='dark';if(!busy)drawStatic()}
    function motionChange(){if(reduced.matches){clearTimeout(idleTimer);cancelAnimationFrame(raf);cancelAnimationFrame(pointerRaf);pointerRaf=0;queued=false;pointer.targetStrength=0;pointer.strength=0;pointer.lastMove=-Infinity;grains.clear();finish()}else scheduleIdle()}
    button.addEventListener('click',advance);
    button.addEventListener('pointermove',move);
    button.addEventListener('pointerleave',leave);
    window.addEventListener('portfolio-theme',syncTheme);
    reduced.addEventListener('change',motionChange);
    const ro=new ResizeObserver(resize);ro.observe(canvas);
    const io=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting)});io.observe(canvas);
    resize();
    return ()=>{
      disposed=true;clearTimeout(idleTimer);cancelAnimationFrame(raf);cancelAnimationFrame(pointerRaf);
      ro.disconnect();io.disconnect();
      button.removeEventListener('click',advance);button.removeEventListener('pointermove',move);button.removeEventListener('pointerleave',leave);
      window.removeEventListener('portfolio-theme',syncTheme);reduced.removeEventListener('change',motionChange);
    };
}
