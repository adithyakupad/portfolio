"use client";
import {useEffect,useRef} from "react";

const alphabet="ACDEFGHIKLMNPQRSTVWY";
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const smooth=(n:number)=>{n=clamp(n);return n*n*(3-2*n)};
type Grain={x:number;y:number;z:number;startX:number;startY:number;angle:number;speed:number;ch:string;highlight:boolean};
type Protein={born:number;x:number;y:number;vx:number;vy:number;rotation:number;spin:number;grains:Grain[]};

function makeProtein(now:number,x:number,y:number):Protein {
 const grains:Grain[]=[];
 const phase=Math.random()*Math.PI*2;
 // A stylized folded chain: a short alpha helix with beta-sheet runs
 // and connecting loops. Not an experimentally measured structure.
 const points=Array.from({length:66},(_,i)=>{
  const t=i/65;
  if(t<.36){const u=t/.36;return {x:-36+22*Math.cos(u*5*Math.PI),y:36-u*72,z:Math.sin(u*5*Math.PI)*17}}
  if(t<.47){const u=(t-.36)/.11;return {x:-58+u*86,y:-36-11*Math.sin(u*Math.PI),z:17*Math.sin(u*Math.PI)}}
  if(t<.85){const u=(t-.47)/.38;return {x:28+25*Math.sin(u*3*Math.PI),y:-36+u*72,z:9*Math.cos(u*3*Math.PI)}}
  const u=(t-.85)/.15;return {x:28-u*56,y:36+12*Math.sin(u*Math.PI),z:0}
 });
 points.forEach((p,i)=>grains.push({...p,startX:(Math.random()-.5)*21,startY:(Math.random()-.5)*120,angle:Math.random()*Math.PI*2,speed:12+Math.random()*33,ch:alphabet[(i*7+Math.floor(phase*8))%alphabet.length],highlight:Math.random()<.15}));
 return {born:now,x,y,vx:-15-Math.random()*11,vy:(Math.random()-.5)*8,rotation:phase,spin:(Math.random()-.5)*.65,grains};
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
  let width=0,height=0,ratio=1,sourceX=0,barWidth=0,raf=0,timer=0;
  let proteins:Protein[]=[];
  const palette=()=>document.documentElement.dataset.theme==="dark"?["#b51630","#e05261","#f4f2ec"]:["#9d1830","#b82b43","#292522"];
  function drawBars(){
   const rect=stripe!.getBoundingClientRect();
   const style=getComputedStyle(document.documentElement);
   barWidth=parseFloat(style.getPropertyValue("--stripe-width"))||24;
   const gap=parseFloat(style.getPropertyValue("--stripe-gap"))||14;
   stripe!.width=Math.round(rect.width*ratio);stripe!.height=Math.round(rect.height*ratio);
   sc!.setTransform(ratio,0,0,ratio,0,0);sc!.clearRect(0,0,rect.width,rect.height);
   const colors=palette(),cols=Math.max(1,Math.floor(barWidth/5.6)),step=barWidth/cols;
   sc!.font="600 "+Math.min(9,step*1.56)+"px ui-monospace, SFMono-Regular, Consolas, monospace";
   sc!.textAlign="center";sc!.textBaseline="middle";
   for(let k=0;k<3;k++)for(let row=0;row<Math.ceil(rect.height/9);row++)for(let col=0;col<cols;col++){
    const seed=(row*23+col*7+k*19)%101;
    sc!.fillStyle=seed%13===0?colors[1]:colors[0];sc!.globalAlpha=seed%9===0?.60:.95;
    sc!.fillText(alphabet[(row*7+col*3+k*11)%alphabet.length],k*(barWidth+gap)+(col+.5)*step,row*9+4);
   }
   sc!.globalAlpha=1;sourceX=rect.left+barWidth/2;
  }
  function resize(){
   width=window.innerWidth;height=window.innerHeight;ratio=Math.min(devicePixelRatio||1,2);
   drift!.width=Math.round(width*ratio);drift!.height=Math.round(height*ratio);
   dc!.setTransform(ratio,0,0,ratio,0,0);proteins=[];cancelAnimationFrame(raf);raf=0;drawBars();
  }
  function render(now:number){
   raf=0;dc!.clearRect(0,0,width,height);const colors=palette();
   proteins=proteins.filter(p=>now-p.born<10000);
   dc!.font="500 8px ui-monospace, SFMono-Regular, Consolas, monospace";
   dc!.textAlign="center";dc!.textBaseline="middle";
   for(const p of proteins){
    const t=(now-p.born)/1000,fold=smooth(t/2.15),fade=1-smooth((t-6.1)/3.9),breakup=smooth((t-6.5)/3.5);
    const angle=p.rotation+p.spin*t,cs=Math.cos(angle),sn=Math.sin(angle);
    const scale=width<760?.58:.86;
    const centerX=p.x+p.vx*t,centerY=p.y+p.vy*t+Math.sin(t*.8)*5;
    for(const g of p.grains){
     const gx=g.x*cs-g.z*sn,depth=g.x*sn+g.z*cs;
     const x=centerX+(g.startX*(1-fold)+gx*fold)*scale+Math.cos(g.angle)*g.speed*breakup;
     const y=centerY+(g.startY*(1-fold)+g.y*fold)*scale+Math.sin(g.angle)*g.speed*breakup;
     dc!.globalAlpha=clamp(fade*(.2+.8*fold)*(.65+depth/150))*(g.highlight?.78:.65);
     dc!.fillStyle=g.highlight?colors[2]:colors[1];dc!.fillText(g.ch,x,y);
    }
   }
   dc!.globalAlpha=1;
   if(proteins.length&&!document.hidden&&!motion.matches)raf=requestAnimationFrame(render);
  }
  function schedule(first=false){
   clearTimeout(timer);
   if(motion.matches)return;
   timer=window.setTimeout(()=>{
    if(!document.hidden&&width>=760&&proteins.length===0){
     const y=height*(.16+Math.random()*.68);
     proteins.push(makeProtein(performance.now(),sourceX,y));
     if(!raf)raf=requestAnimationFrame(render);
    }
    schedule();
   },first?3500+Math.random()*3500:11000+Math.random()*15000);
  }
  function motionChange(){cancelAnimationFrame(raf);raf=0;proteins=[];dc!.clearRect(0,0,width,height);schedule(true)}
  function visibility(){if(document.hidden){cancelAnimationFrame(raf);raf=0;proteins=[];dc!.clearRect(0,0,width,height)}else schedule(true)}
  resize();schedule(true);
  window.addEventListener("resize",resize);window.addEventListener("portfolio-theme",drawBars);
  motion.addEventListener("change",motionChange);document.addEventListener("visibilitychange",visibility);
  return ()=>{clearTimeout(timer);cancelAnimationFrame(raf);window.removeEventListener("resize",resize);window.removeEventListener("portfolio-theme",drawBars);motion.removeEventListener("change",motionChange);document.removeEventListener("visibilitychange",visibility)};
 },[]);
 return <div aria-hidden="true"><canvas className="protein-drift" ref={driftRef}/><div className="stripes ascii-stripes"><canvas ref={stripeRef}/></div></div>;
}
