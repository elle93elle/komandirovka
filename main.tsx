import React, {useEffect,useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import TripScreen from './TripScreen';
import './style.css';

function App(){
 const screen=useRef<HTMLDivElement>(null),landing=useRef<HTMLIFrameElement>(null),closeButton=useRef<HTMLButtonElement>(null);
 const [scale,setScale]=useState(1),[open,setOpen]=useState(false);
 useEffect(()=>{const receive=(e:MessageEvent)=>{if(e.origin===location.origin&&e.source===landing.current?.contentWindow&&e.data?.type==='open-trip-prototype')setOpen(true)};window.addEventListener('message',receive);return()=>window.removeEventListener('message',receive)},[]);
 useEffect(()=>{if(!open)return;closeButton.current?.focus();const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();setOpen(false)}};window.addEventListener('keydown',key);return()=>{window.removeEventListener('keydown',key);landing.current?.focus()}},[open]);
 useLayoutEffect(()=>{
  const observer=new ResizeObserver(([entry])=>setScale(entry.contentRect.width/1440));
  if(screen.current)observer.observe(screen.current);
  return ()=>observer.disconnect();
 },[open]);
 return <main className="start-page"><iframe ref={landing} title="Стартовая страница проекта" src="./landing.html" className="landing-scene" inert={open}/>{open&&<div className="prototype-overlay" role="dialog" aria-modal="true" aria-label="Прототип сервиса командировок" onClick={()=>setOpen(false)}><div className="prototype-stage" onClick={e=>e.stopPropagation()}><button ref={closeButton} className="prototype-close" aria-label="Закрыть прототип" onClick={()=>setOpen(false)}>×</button><div className="tablet" aria-label="Макет планшета"><span className="camera"/><div ref={screen} className="tablet-screen"><div className="design-canvas" style={{transform:`scale(${scale})`}}><TripScreen/></div></div></div></div></div>}</main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
