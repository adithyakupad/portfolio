"use client";
import {useEffect,useState} from "react";
type Phase="closed"|"binding-open"|"open"|"binding-close";
export function PokeSwitch(){
 const [phase,setPhase]=useState<Phase>("closed");
 const [frame,setFrame]=useState(0);
 const opened=phase==="open"||phase==="binding-close";
 const busy=phase.startsWith("binding");
 useEffect(()=>{if(!busy)return;const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const timer=window.setTimeout(()=>setPhase(phase==="binding-open"?"open":"closed"),reduce?0:850);return()=>window.clearTimeout(timer)},[phase,busy]);
 useEffect(()=>{if(phase!=="open"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const timer=window.setInterval(()=>setFrame(i=>(i+1)%2),220);return()=>window.clearInterval(timer)},[phase]);
 return <div className="poke-switch" data-phase={phase}>
 <div className="poke-label">PokéSwitch-390</div>
 <div className="poke-stage">
 <button type="button" className="poke-ligand" disabled={busy} onClick={()=>setPhase(opened?"binding-close":"binding-open")} aria-label={opened?"Bind Closease to return Chimchar":"Bind Openase to release Chimchar"}>
 <pre aria-hidden="true">{opened?"  __\n /==\\_\n \\_  /\n   \\/":"  __\n /  \\__\n \\__  /\n    \\/"}</pre><span>{opened?"Closease":"Openase"}</span></button>
 <svg className="poke-ball" viewBox="0 0 80 80" aria-hidden="true"><g className="poke-lid"><path d="M13 40 A27 27 0 0 1 67 40Z" fill="#b51630" stroke="#e85a64"/><path d="M13 40H67" stroke="#202020" strokeWidth="4"/></g><path d="M13 40 A27 27 0 0 0 67 40Z" fill="#e5e0d9" stroke="#777"/><circle cx="40" cy="40" r="7" fill="#f5f2ec" stroke="#202020" strokeWidth="4"/></svg>
 {opened&&<div className="poke-chimchar" role="img" aria-label="Chimchar" style={{backgroundPosition:`-${(phase==="binding-close"?2:frame)*69}px 0`}}/>}
 </div><div className="poke-status" aria-live="polite">{phase==="closed"?"P₀ + Openase ⇌ P₀·Openase":phase==="binding-open"?"Binding → conformational change":phase==="open"?"Phenotype: CHIMCHAR":"Binding → sequestration"}</div><div className="poke-status">{phase==="open"?"Unexpected combustion.":phase==="closed"?"Specimen sequestered.":""}</div>
 </div>;
}
