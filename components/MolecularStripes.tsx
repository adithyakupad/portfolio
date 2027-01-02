"use client";
import {useEffect,useRef} from "react";

const alphabet="ACDEFGHIKLMNPQRSTVWY";
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const smooth=(n:number)=>{n=clamp(n);return n*n*(3-2*n)};
type Grain={x:number;y:number;z:number;startX:number;startY:number;angle:number;speed:number;ch:string;highlight:boolean};
type BarGrain={x:number;y:number;ch:string;highlight:boolean;alpha:number;angle:number;amplitude:number;dx:number;dy:number;vx:number;vy:number};
type Protein={rare:boolean;born:number;x:number;y:number;vx:number;vy:number;rotation:number;spin:number;grains:Grain[]};

function makeProtein(now:number,x:number,y:number,rare:boolean):Protein {
 const grains:Grain[]=[];
 const phase=Math.random()*Math.PI*2;
 // A stylized folded chain: a short alpha helix with beta-sheet runs
 // and connecting loops. Not an experimentally measured structure.
 const points=rare?Array.from({length:84},(_,i)=>{
  // A rare, stylized beta-barrel-like fold with alternating strands and loops.
  const strand=i/14, k=Math.floor(strand),u=strand-k;
  const a=(k+.18*Math.sin(u*Math.PI))*Math.PI/3;
  const r=33+4*Math.sin(u*Math.PI);
  return {x:r*Math.cos(a),y:(k%2?1-2*u:2*u-1)*34,z:r*Math.sin(a)};
 }):Array.from({length:66},(_,i)=>{
  const t=i/65;
  if(t<.36){const u=t/.36;return {x:-36+22*Math.cos(u*5*Math.PI),y:36-u*72,z:Math.sin(u*5*Math.PI)*17}}
  if(t<.47){const u=(t-.36)/.11;return {x:-58+u*86,y:-36-11*Math.sin(u*Math.PI),z:17*Math.sin(u*Math.PI)}}
  if(t<.85){const u=(t-.47)/.38;return {x:28+25*Math.sin(u*3*Math.PI),y:-36+u*72,z:9*Math.cos(u*3*Math.PI)}}
  const u=(t-.85)/.15;return {x:28-u*56,y:36+12*Math.sin(u*Math.PI),z:0}
 });
 points.forEach((p,i)=>grains.push({...p,startX:(Math.random()-.5)*21,startY:(Math.random()-.5)*120,angle:Math.random()*Math.PI*2,speed:12+Math.random()*33,ch:alphabet[(i*7+Math.floor(phase*8))%alphabet.length],highlight:Math.random()<.15}));
 return {rare,born:now,x,y,vx:-32-Math.random()*12,vy:(Math.random()-.5)*8,rotation:phase,spin:(Math.random()-.5)*.65,grains};
}

export function MolecularStripes(){
 const stripeRef=useRef<HTMLCanvasElement>(null);
 const driftRef=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const stripe=stripeRef.current,drift=driftRef.current;
  if(!stripe||!drift)return;
  const sc=stripe.getContext("2d"),dc=drift.getContext("2d");
  if(!sc||!dc)return;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let width=0,height=0,ratio=1,sourceX=0,barWidth=0,raf=0,timer=0,mobileClipX=0;
  let proteins:Protein[]=[];
  let firstProtein=true;
  let barGrains:BarGrain[]=[];
  let barRaf=0,barLeft=0,barTop=0,barW=0,barH=0,barFont=9;
  let lastMove=-Infinity,energy=0,mouseX=0,mouseY=0,windX=0,windY=0;
  const seedRand=(n:number)=>{const r=Math.sin(n*127.1+311.7)*43758.5453;return r-Math.floor(r)};
  const resetBars=()=>{energy=0;lastMove=-Infinity;windX=0;windY=0;cancelAnimationFrame(barRaf);barRaf=0;for(const g of barGrains)g.dx=g.dy=g.vx=g.vy=0;};
  const palette=()=>document.documentElement.dataset.theme==="dark"?["#b51630","#e05261","#f4f2ec"]:["#9d1830","#b82b43","#292522"];
  // Build stable home positions from the three stripe columns. The extra
  // transparent canvas margin allows individual grains to leave their strip.
  function layoutBars(){
   resetBars();
   const rect=stripe!.getBoundingClientRect(),strip=stripe!.parentElement!.getBoundingClientRect();
   const style=getComputedStyle(document.documentElement);
   barWidth=parseFloat(style.getPropertyValue("--stripe-width"))||24;
   const gap=parseFloat(style.getPropertyValue("--stripe-gap"))||14;
   barLeft=rect.left;barTop=rect.top;barW=rect.width;barH=rect.height;
   stripe!.width=Math.round(barW*ratio);stripe!.height=Math.round(barH*ratio);
   sc!.setTransform(ratio,0,0,ratio,0,0);
   const offset=strip.left-rect.left,cols=Math.max(1,Math.floor(barWidth/5.6)),step=barWidth/cols;
   barFont=Math.min(9,step*1.56);
   barGrains=[];
   for(let k=0;k<3;k++)for(let row=0;row<Math.ceil(barH/9);row++)for(let col=0;col<cols;col++){
    const seed=(row*23+col*7+k*19)%101,index=barGrains.length;
    barGrains.push({x:offset+k*(barWidth+gap)+(col+.5)*step,y:row*9+4,ch:alphabet[(row*7+col*3+k*11)%alphabet.length],highlight:seed%13===0,alpha:seed%9===0?.60:.95,angle:seedRand(index+17)*Math.PI*2,amplitude:6+seedRand(index+81)*13,dx:0,dy:0,vx:0,vy:0});
   }
   sourceX=strip.left+barWidth/2;
   paintBars();
  }
  function paintBars(){
   const colors=palette();
   sc!.clearRect(0,0,barW,barH);
   sc!.font="600 "+barFont+"px ui-monospace, SFMono-Regular, Consolas, monospace";
   sc!.textAlign="center";sc!.textBaseline="middle";
   for(const g of barGrains){
    sc!.fillStyle=g.highlight?colors[1]:colors[0];sc!.globalAlpha=g.alpha;
    sc!.fillText(g.ch,g.x+g.dx,g.y+g.dy);
   }
   sc!.globalAlpha=1;
  }
  function scatterFrame(now:number){
   barRaf=0;
   if(now-lastMove>120)energy*=.79;else energy+=(1-energy)*.26;
   windX*=.87;windY*=.87;
   let peak=0;
   for(const g of barGrains){
    const dist2=(g.x-mouseX)**2+(g.y-mouseY)**2;
    const influence=energy*Math.exp(-2*dist2/(38*38));
    // Each grain is spring-bound to a unique home. Small, independently
    // directed impulses avoid wave/ring deformation and preserve the bars.
    const tx=influence*(Math.cos(g.angle)*g.amplitude+windX*4);
    const ty=influence*(Math.sin(g.angle)*g.amplitude+windY*4);
    g.vx=(g.vx+(tx-g.dx)*.19)*.73;g.vy=(g.vy+(ty-g.dy)*.19)*.73;
    g.dx+=g.vx;g.dy+=g.vy;
    peak=Math.max(peak,Math.abs(g.dx),Math.abs(g.dy),Math.abs(g.vx),Math.abs(g.vy));
   }
   if(energy<.006&&peak<.06){resetBars();paintBars();return}
   paintBars();
   barRaf=requestAnimationFrame(scatterFrame);
  }
  function stirBars(event:PointerEvent){
   if(motion.matches||event.pointerType==="touch"||document.hidden)return;
   const near=event.clientX>=barLeft+6&&event.clientX<=barLeft+barW-6&&event.clientY>=barTop&&event.clientY<=barTop+barH;
   if(!near){lastMove=-Infinity;return}
   const x=event.clientX-barLeft,y=event.clientY-barTop,now=performance.now();
   if(now-lastMove<170){windX=Math.max(-1,Math.min(1,(x-mouseX)/10));windY=Math.max(-1,Math.min(1,(y-mouseY)/10))}else windX=windY=0;
   mouseX=x;mouseY=y;lastMove=now;if(!barRaf)barRaf=requestAnimationFrame(scatterFrame);
  }
  function leaveBars(){lastMove=-Infinity}
  function resize(){
   width=window.innerWidth;height=window.innerHeight;ratio=Math.min(devicePixelRatio||1,2);
   drift!.width=Math.round(width*ratio);drift!.height=Math.round(height*ratio);
   dc!.setTransform(ratio,0,0,ratio,0,0);proteins=[];cancelAnimationFrame(raf);raf=0;layoutBars();
   // Reserve the actual reading column; even stray grains cannot cross it.
   const shell=document.querySelector('.shell');
   mobileClipX=shell?Math.max(0,shell.getBoundingClientRect().right-parseFloat(getComputedStyle(shell).paddingRight)+3):Math.max(0,sourceX-20);
  }
  function render(now:number){
   raf=0;dc!.clearRect(0,0,width,height);const colors=palette();
   proteins=proteins.filter(p=>now-p.born<12500);
   const mobile=width<760;
   dc!.save();
   if(mobile){dc!.beginPath();dc!.rect(mobileClipX,0,Math.max(0,width-mobileClipX),height);dc!.clip()}
   dc!.font=(mobile?"500 5.5px":"500 8px")+" ui-monospace, SFMono-Regular, Consolas, monospace";
   dc!.textAlign="center";dc!.textBaseline="middle";
   for(const p of proteins){
    const t=(now-p.born)/1000,fold=smooth(t/2.15),fade=1-smooth((t-8.5)/4),breakup=smooth((t-8.8)/3.7);
    const angle=p.rotation+p.spin*t,cs=Math.cos(angle),sn=Math.sin(angle);
    const scale=mobile?.32:.96;
    const centerX=p.x+p.vx*t*(mobile?.032:1),centerY=p.y+p.vy*t*(mobile?2.5:1)+Math.sin(t*.8)*(mobile?2:5);
    for(let i=0;i<p.grains.length;i++){
     if(mobile&&i%2)continue;
     const g=p.grains[i];
     const gx=g.x*cs-g.z*sn,depth=g.x*sn+g.z*cs;
     const x=centerX+(g.startX*(1-fold)+gx*fold)*scale+Math.cos(g.angle)*g.speed*breakup*(mobile?.24:1);
     const y=centerY+(g.startY*(1-fold)+g.y*fold)*scale+Math.sin(g.angle)*g.speed*breakup*(mobile?.24:1);
     dc!.globalAlpha=clamp(fade*(.2+.8*fold)*(.65+depth/150))*(mobile?(g.highlight?.48:.40):(g.highlight?.78:.65));
     dc!.fillStyle=g.highlight?colors[2]:p.rare?(document.documentElement.dataset.theme==='dark'?(i%5===0?'#ffe2a0':'#e2b553'):(i%5===0?'#b5791b':'#99620c')):colors[1];dc!.fillText(g.ch,x,y);
    }
    // A rare encounter blooms into a brief gold ASCII constellation.
    // Mobile shares the same clipped gutter, keeping the copy unobstructed.
    if(p.rare&&t>.8&&t<3.2){
     const u=(t-.8)/2.4;
     dc!.save();dc!.font=(mobile?"600 6px":"600 10px")+" ui-monospace, SFMono-Regular, Consolas, monospace";
     dc!.fillStyle=document.documentElement.dataset.theme==='dark'?'#ffe2a0':'#99620c';
     dc!.shadowColor="#e2b553";dc!.shadowBlur=mobile?2:8;
     for(let j=0;j<(mobile?14:32);j++){
      const a=seedRand(j+410)*Math.PI*2,dist=(20+seedRand(j+89)*43)*u*(mobile?.35:1);
      dc!.globalAlpha=Math.sin(u*Math.PI)*(mobile?.43:.9);
      dc!.fillText(j%3===0?'*':'+',centerX+Math.cos(a)*dist,centerY+Math.sin(a)*dist);
     }
     dc!.restore();
    }
   }
   dc!.globalAlpha=1;dc!.restore();
   if(proteins.length&&!document.hidden&&!motion.matches)raf=requestAnimationFrame(render);
  }
  function schedule(first=false){
   clearTimeout(timer);
   if(motion.matches)return;
   timer=window.setTimeout(()=>{
    if(!document.hidden&&proteins.length===0){
     const y=height*(.16+Math.random()*.68);
     const rare=Math.random()<(firstProtein?1/4:1/8192);
     firstProtein=false;
     proteins.push(makeProtein(performance.now(),sourceX,y,rare));
     if(!raf)raf=requestAnimationFrame(render);
    }
    schedule();
   },first?3500+Math.random()*3500:width<760?16000+Math.random()*16000:11000+Math.random()*15000);
  }
  function motionChange(){resetBars();paintBars();cancelAnimationFrame(raf);raf=0;proteins=[];dc!.clearRect(0,0,width,height);schedule(true)}
  function visibility(){if(document.hidden){resetBars();paintBars();cancelAnimationFrame(raf);raf=0;proteins=[];dc!.clearRect(0,0,width,height)}else schedule(true)}
  resize();schedule(true);
  window.addEventListener("resize",resize);window.addEventListener("portfolio-theme",paintBars);
  window.addEventListener("pointermove",stirBars,{passive:true});window.addEventListener("pointerout",leaveBars);
  motion.addEventListener("change",motionChange);document.addEventListener("visibilitychange",visibility);
  return ()=>{clearTimeout(timer);cancelAnimationFrame(raf);cancelAnimationFrame(barRaf);window.removeEventListener("resize",resize);window.removeEventListener("portfolio-theme",paintBars);window.removeEventListener("pointermove",stirBars);window.removeEventListener("pointerout",leaveBars);motion.removeEventListener("change",motionChange);document.removeEventListener("visibilitychange",visibility)};
 },[]);
 return <div aria-hidden="true"><canvas className="protein-drift" ref={driftRef}/><div className="stripes ascii-stripes"><canvas ref={stripeRef}/></div></div>;
}
