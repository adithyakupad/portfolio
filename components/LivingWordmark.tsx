"use client";
import {useEffect,useRef} from "react";
import {mountLivingWordmark} from "@/lib/livingWordmark";
export function LivingWordmark(){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 const buttonRef=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  const canvas=canvasRef.current,button=buttonRef.current;
  if(!canvas||!button)return;
  const dispose=mountLivingWordmark(canvas,button);
  if(!dispose)return;
  button.dataset.ready="true";
  return ()=>{delete button.dataset.ready;dispose()};
 },[]);
 return <button ref={buttonRef} type="button" className="living-wordmark" aria-label="Adithya Upadhyayula, show next wordmark representation" title="Click to transform the wordmark">
  <span className="wordmark-fallback" aria-hidden="true">adithya</span>
  <canvas ref={canvasRef} role="img" aria-label="Adithya, composed of ASCII characters"/>
 </button>;
}
