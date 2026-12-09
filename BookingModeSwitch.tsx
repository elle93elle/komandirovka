import React, {useLayoutEffect, useRef} from 'react';

export default function BookingModeSwitch({mode,onChange,disabled}){
 const thumb=useRef<HTMLSpanElement>(null);
 const previous=useRef(mode);
 const motion=useRef<Animation|null>(null);
 useLayoutEffect(()=>{
  if(previous.current===mode)return;
  const el=thumb.current;
  const old=previous.current==='auto'?{x:0,width:143}:{x:147,width:114};
  const next=mode==='auto'?{x:0,width:143}:{x:147,width:114};
  const current=el&&motion.current?.playState==='running'?{transform:getComputedStyle(el).transform,width:getComputedStyle(el).width}:null;
  motion.current?.cancel();previous.current=mode;
  if(!el||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const direction=Math.sign(next.x-old.x);
  motion.current=el.animate([
   {transform:current?.transform||`translateX(${old.x}px)`,width:current?.width||`${old.width}px`},
   {transform:`translateX(${next.x+direction*8}px)`,width:`${next.width}px`,offset:.65},
   {transform:`translateX(${next.x-direction*3}px)`,width:`${next.width}px`,offset:.84},
   {transform:`translateX(${next.x}px)`,width:`${next.width}px`}
  ],{duration:440,easing:'ease-out'});
 },[mode]);
 useLayoutEffect(()=>()=>motion.current?.cancel(),[]);
 return <div className="booking-mode-switch" role="group" aria-label="Способ сборки командировки" data-node-id="355:7635">
  <span ref={thumb} className="booking-mode-thumb" aria-hidden="true" style={{width:mode==='auto'?143:114,transform:`translateX(${mode==='auto'?0:147}px)`}}/>
  <button type="button" className="booking-mode-auto" aria-pressed={mode==='auto'} disabled={disabled} onClick={()=>onChange('auto')}>Соберем за вас</button>
  <button type="button" className="booking-mode-manual" aria-pressed={mode==='manual'} disabled={disabled} onClick={()=>onChange('manual')}>Сам решууу</button>
 </div>;
}
