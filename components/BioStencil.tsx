"use client";

import { useEffect, useRef } from "react";

// Stylized electrode routing inspired by the supplied micrograph, not a chip schematic.
type Trace = { d: string; x: number; y: number };
const quadrant: Trace[] = [
  {d:"M-40 22 L50 92 H422 Q440 92 455 108 L505 158",x:505,y:158},
  {d:"M-40 150 H365",x:365,y:150},
  {d:"M-40 210 H430 Q447 210 460 224 L510 275",x:510,y:275},
  {d:"M-40 280 H365",x:365,y:280},
  {d:"M-40 338 H555 Q570 338 585 354 L640 408",x:640,y:408},
  {d:"M-40 373 H430 Q447 373 462 388 L510 438",x:510,y:438},
  {d:"M-40 438 H365",x:365,y:438},
  {d:"M450 -40 V5 Q450 20 468 38 L556 125 Q574 143 574 160 V218 Q574 236 590 252 L635 297",x:635,y:297},
  {d:"M592 -40 V84 Q592 103 607 118 L652 163",x:652,y:163},
  {d:"M680 -40 V323 Q680 344 698 362 L747 411",x:747,y:411},
  {d:"M716 -40 V208 Q716 226 732 242 L773 283",x:773,y:283},
  {d:"M792 -40 V94 Q792 112 777 127 L749 155",x:749,y:155}
];
const cells=[
 "M492 276 C466 237 482 182 525 174 C564 152 607 183 617 227 C627 268 655 286 697 286 C738 286 759 325 741 361 C724 392 681 395 647 367 C612 338 568 356 536 325 Z",
 "M949 293 C936 259 959 218 1001 214 C1048 210 1084 245 1070 287 C1061 324 1016 344 981 324 Z",
 "M552 639 C565 588 615 560 662 584 C703 604 719 561 760 558 C802 550 834 590 817 628 C805 663 843 696 815 734 C785 770 727 750 699 720 C658 686 620 725 580 695 Z",
 "M1189 525 C1211 489 1262 490 1293 516 C1320 540 1358 532 1384 562 C1408 595 1369 619 1333 610 C1298 600 1275 633 1238 616 C1197 603 1171 563 1189 525 Z",
 "M1370 -45 C1344 2 1378 45 1433 48 C1485 52 1512 9 1500 -45",
 "M172 657 C138 622 154 571 205 566 C255 560 285 600 271 643 C256 683 210 692 172 657 Z"
];
const transforms=["","translate(1600 0) scale(-1 1)","translate(0 900) scale(1 -1)","translate(1600 900) scale(-1 -1)"];

export function BioStencil(){
 const root=useRef<SVGSVGElement>(null);
 useEffect(()=>{
   const svg=root.current;
   if(!svg)return;
   const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
   const groups=Array.from(svg.querySelectorAll<SVGGElement>("[data-electrode]"));
   let timer:ReturnType<typeof setTimeout>|undefined;
   const active=new Set<Animation>();
   function stop(){
     if(timer!==undefined)clearTimeout(timer);
     timer=undefined;
     active.forEach(a=>a.cancel());
     active.clear();
   }
   function schedule(){
     if(motion.matches||document.hidden)return;
     timer=setTimeout(()=>{
       timer=undefined;
       if(motion.matches||document.hidden)return;
       const g=groups[Math.floor(Math.random()*groups.length)];
       const pulse=g?.querySelector<SVGGElement>(".electrode-pulse");
       if(pulse){
         const animation=pulse.animate([{opacity:0},{opacity:.7,offset:.38},{opacity:0}],{duration:1800+Math.random()*1800,easing:"ease-in-out"});
         active.add(animation);
         animation.onfinish=()=>active.delete(animation);
         animation.oncancel=()=>active.delete(animation);
       }
       schedule();
     },2200+Math.random()*5800);
   }
   function restart(){stop();schedule();}
   motion.addEventListener("change",restart);
   document.addEventListener("visibilitychange",restart);
   schedule();
   return ()=>{stop();motion.removeEventListener("change",restart);document.removeEventListener("visibilitychange",restart)};
 },[]);
 return <div className="bio-stencil" aria-hidden="true">
   <svg ref={root} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
     <g className="stencil-cells" fill="none">{cells.map((d,i)=><path key={i} d={d}/>)}</g>
     {transforms.map((transform,q)=><g key={q} transform={transform||undefined}>{quadrant.map((t,i)=><g key={i} data-electrode="">
       <g className="electrode-base"><path d={t.d} fill="none"/><circle cx={t.x} cy={t.y} r="3.2" fill="none"/></g>
       <g className="electrode-pulse"><path d={t.d} fill="none" pathLength={100} strokeDasharray="12 88" strokeDashoffset="-88"/><circle cx={t.x} cy={t.y} r="3.2"/></g>
     </g>)}</g>)}
   </svg>
 </div>;
}
