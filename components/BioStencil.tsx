"use client";
import {useEffect,useRef} from "react";

// Hand-traced geometry from the reference micrograph, not a functional chip schematic.
type Point=[number,number];
const traces:Point[][]=[
 [[-20,8],[38,67],[450,67],[515,132]],
 [[-20,132],[378,132]],
 [[-20,195],[450,195],[515,261]],
 [[-20,260],[378,260]],
 [[-20,311],[570,311],[650,390]],
 [[-20,337],[461,337],[515,390]],
 [[-20,388],[378,390]],
 [[-20,570],[458,570],[515,520]],
 [[-20,596],[568,596],[650,520]],
 [[-20,646],[378,648]],
 [[-20,712],[450,712],[515,648]],
 [[-20,776],[378,776]],
 [[-20,892],[38,842],[450,842],[515,776]],
 [[410,-20],[410,28],[515,132]],
 [[582,-20],[582,66],[650,134]],
 [[582,-20],[582,197],[650,261]],
 [[705,-20],[705,312],[787,390]],
 [[732,-20],[732,211],[787,262]],
 [[842,-20],[842,82],[787,134]],
 [[874,-20],[874,82],[924,134]],
 [[980,-20],[980,213],[924,262]],
 [[1006,-20],[1006,312],[924,390]],
 [[1131,-20],[1131,197],[1060,263]],
 [[1131,-20],[1131,66],[1060,134]],
 [[1268,-20],[1268,60],[1196,134]],
 [[1736,12],[1670,73],[1260,73],[1196,134]],
 [[1736,136],[1333,136]],
 [[1736,200],[1260,200],[1196,263]],
 [[1736,264],[1333,264]],
 [[1736,314],[1140,314],[1060,390]],
 [[1736,340],[1250,340],[1196,390]],
 [[1736,392],[1333,392]],
 [[1736,573],[1250,573],[1196,520]],
 [[1736,598],[1140,598],[1060,520]],
 [[1736,650],[1333,650]],
 [[1736,716],[1260,716],[1196,650]],
 [[1736,780],[1333,780]],
 [[1736,894],[1670,846],[1260,846],[1196,776]],
 [[582,916],[582,714],[650,648]],
 [[582,916],[582,844],[650,776]],
 [[705,916],[705,602],[787,520]],
 [[732,916],[732,702],[787,648]],
 [[842,916],[842,831],[787,776]],
 [[874,916],[874,831],[924,776]],
 [[980,916],[980,714],[924,648]],
 [[1006,916],[1006,602],[924,520]],
 [[1128,916],[1128,714],[1060,648]],
 [[1128,916],[1128,844],[1060,776]]
];
const cells=[
 {x:624,y:234,rx:127,ry:104},
 {x:1102,y:255,rx:82,ry:76},
 {x:1500,y:15,rx:112,ry:73},
 {x:731,y:636,rx:145,ry:127},
 {x:945,y:850,rx:125,ry:118},
 {x:1372,y:524,rx:125,ry:100},
 {x:337,y:690,rx:70,ry:66}
];
// Deterministic organic detail: irregular colony contours, internal nuclei, neurites.
function noise(n:number){let v=(n+1)>>>0;v=Math.imul(v^ (v>>>16),0x45d9f3b);v=Math.imul(v^(v>>>16),0x45d9f3b);return ((v^(v>>>16))>>>0)/4294967296}
function coord(n:number){return n.toFixed(2)}
function contour(x:number,y:number,rx:number,ry:number,seed:number,scale=1){
 return Array.from({length:73},(_,i)=>{const a=i/72*Math.PI*2;const k=scale*(1+.09*Math.sin(a*5+seed)+.05*Math.cos(a*9+seed*2)+.035*(noise(i+seed*91)-.5));return (i?"L":"M")+(x+rx*k*Math.cos(a)).toFixed(1)+" "+(y+ry*k*Math.sin(a)).toFixed(1)}).join(" ")+" Z";
}
function route(points:Point[]){return points.map(([x,y],i)=>(i?"L":"M")+x+" "+y).join(" ")}
export function BioStencil(){
 const root=useRef<SVGSVGElement>(null);
 useEffect(()=>{
  const svg=root.current;if(!svg)return;
  const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const groups=Array.from(svg.querySelectorAll<SVGGElement>("[data-electrode]"));
  const paths=groups.map(g=>g.querySelector<SVGPathElement>(".trace")!);
  const sparks=groups.map(g=>g.querySelector<SVGCircleElement>(".spark")!);
  const terminals=groups.map(g=>g.querySelector<SVGCircleElement>(".terminal-flash")!);
  const lengths=paths.map(p=>p.getTotalLength());
  const colonies=Array.from(svg.querySelectorAll<SVGGElement>(".organic-colonies > g"));
  let nextColony=0;let activeColony:SVGGElement|undefined;let colonyEnd=0;
  type Pulse={index:number;start:number;duration:number};
  let pulses:Pulse[]=[];let frame=0;let next=0;
  function reset(){cancelAnimationFrame(frame);activeColony?.classList.remove("colony-active");activeColony=undefined;pulses=[];sparks.forEach(s=>s.setAttribute("opacity","0"));terminals.forEach(s=>s.setAttribute("opacity","0"))}
  function tick(now:number){
   if(document.hidden||motion.matches)return;
   if(activeColony&&now>=colonyEnd){activeColony.classList.remove("colony-active");activeColony=undefined}
   if(now>=nextColony&&colonies.length){activeColony=colonies[Math.floor(Math.random()*colonies.length)];activeColony.classList.add("colony-active");colonyEnd=now+2200;nextColony=now+25000+Math.random()*35000}
   if(now>=next){
    const available=groups.map((_,i)=>i).filter(i=>!pulses.some(p=>p.index===i));
    for(let j=0;j<3&&available.length;j++){
     const i=available.splice(Math.floor(Math.random()*available.length),1)[0];
     pulses.push({index:i,start:now+j*160,duration:600+lengths[i]*1.65+Math.random()*300});
    }
    next=now+650+Math.random()*1000;
   }
   pulses=pulses.filter(p=>{
    const {index:i}=p;const t=(now-p.start)/p.duration;
    if(t<0)return true;
    if(t<=1){const pt=paths[i].getPointAtLength(lengths[i]*t);sparks[i].setAttribute("cx",String(pt.x));sparks[i].setAttribute("cy",String(pt.y));sparks[i].setAttribute("opacity",String(Math.min(1,t*12)));return true}
    sparks[i].setAttribute("opacity","0");
    const fade=Math.max(0,1-(now-p.start-p.duration)/550);terminals[i].setAttribute("opacity",String(fade));return fade>0;
   });
   frame=requestAnimationFrame(tick);
  }
  function restart(){reset();next=0;nextColony=performance.now()+18000+Math.random()*20000;if(!document.hidden&&!motion.matches)frame=requestAnimationFrame(tick)}
  motion.addEventListener("change",restart);document.addEventListener("visibilitychange",restart);restart();
  return()=>{reset();motion.removeEventListener("change",restart);document.removeEventListener("visibilitychange",restart)};
 },[]);
 return <div className="bio-stencil" aria-hidden="true"><svg ref={root} viewBox="0 0 1716 896" preserveAspectRatio="xMidYMid slice" focusable="false">
 <g className="organic-colonies">
 {cells.map(({x,y,rx,ry},i)=><g key={i}>
  <path className="colony-body" d={contour(x,y,rx,ry,i+1)}/>
  {[.78,.55,.31].map((scale,j)=><path key={j} className="colony-contour" d={contour(x,y,rx,ry,i+1+j*3,scale)}/>)}
  {Array.from({length:44},(_,j)=>{const a=noise(j+i*81)*Math.PI*2;const rr=Math.sqrt(noise(j+i*81+61));const cx=x+Math.cos(a)*rx*rr*.84;const cy=y+Math.sin(a)*ry*rr*.84;return <circle key={j} className="cell-grain" cx={coord(cx)} cy={coord(cy)} r={coord(.7+noise(j+150)*2.1)}/>})}
  {Array.from({length:32},(_,j)=>{const a=j/32*Math.PI*2;const len=35+noise(j+i*47)*145;const ax=x+rx*.7*Math.cos(a),ay=y+ry*.7*Math.sin(a);const bx=x+(rx+len)*Math.cos(a+.08),by=y+(ry+len)*Math.sin(a+.08);return <path className="neurite" key={j} d={"M"+coord(ax)+" "+coord(ay)+" Q"+coord((ax+bx)/2)+" "+coord((ay+by)/2)+" "+coord(bx)+" "+coord(by)}/>})}
 </g>)}
 </g>
 <g className="electrode-array">{traces.map((points,i)=>{const [x,y]=points[points.length-1];return <g data-electrode="" key={i}><path className="trace" d={route(points)} fill="none"/><circle className="electrode-pad" cx={x} cy={y} r="6"/><circle className="spark" cx={x} cy={y} r="3" opacity="0"/><circle className="terminal-flash" cx={x} cy={y} r="7" opacity="0"/></g>})}</g>
 </svg></div>;
}
