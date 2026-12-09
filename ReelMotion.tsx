import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ShaderEffect} from '@figma/expressive-components';
import {setup, render, manifest} from './lib/custom-effects/CodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d';
import {SPIN_DURATION,spinPosition} from './spinTiming';

const STEP=146;
const SLOTS=[-2,-1,0,1,2];

function ProjectedCard({item,distance,Card}){
 const params=useRef({opacity:100,perspective:0.25999999046325684,angle:0});
 params.current.angle=-14*Math.max(-1,Math.min(1,distance));
 params.current.opacity=100-55*Math.min(Math.abs(distance),1);
 // Keep GPU resources stable while the animated shader reads updated parameters.
 const shaders=useMemo(()=>[{setup,render,manifest:{...manifest,isAnimated:true},params:params.current}],[]);
 return <ShaderEffect className="reel-projected-effect" width={582} height={136} shaders={shaders}><Card item={item}/></ShaderEffect>;
}

export default function ReelMotion({active,hotels,selected,onComplete,clock,Card}){
 const [position,setPosition]=useState(0);
 const complete=useRef(onComplete);
 complete.current=onComplete;
 const sharedClock=useRef(clock);
 sharedClock.current=clock;
 useEffect(()=>{
  if(!active){setPosition(0);return}
  let frame=0,start:number|undefined;
  const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?150:SPIN_DURATION*1000;
  const tick=(now:number)=>{
   start??=now+120;
   const t=Math.max(0,Math.min(1,sharedClock.current?.()??(now-start)/duration));
   setPosition(spinPosition(t));
   if(t<1)frame=requestAnimationFrame(tick);
   else complete.current();
  };
  frame=requestAnimationFrame(tick);
  return ()=>cancelAnimationFrame(frame);
 },[active]);

 const progress=active?position:0;
 const whole=Math.floor(progress),fraction=progress-whole;
 if(!active)return null;
 return <div className="reel-motion" aria-hidden="true">
  {SLOTS.map(slot=>{
   const distance=slot-fraction;
   if(Math.abs(distance)>1.42)return null;
   const strength=Math.min(Math.abs(distance),1);
   const angle=-14*Math.max(-1,Math.min(1,distance));
   const opacity=100-55*strength;
   const item=hotels[((selected+whole+slot)%hotels.length+hotels.length)%hotels.length];
   return <div className="reel-projected-row" key={slot} data-angle={angle.toFixed(2)} data-opacity={opacity.toFixed(2)} style={{transform:`translateY(${71+distance*STEP}px)`}}>
    <ProjectedCard item={item} distance={distance} Card={Card}/>
   </div>;
  })}
 </div>;
}
