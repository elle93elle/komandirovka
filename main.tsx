import React, {useEffect,useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import TripScreen from './TripScreen';
import './style.css';
import LandingScene from './LandingScene';
import './LandingScene.css';

function App(){
 const screen=useRef<HTMLDivElement>(null),landing=useRef<HTMLDivElement>(null),closeButton=useRef<HTMLButtonElement>(null);
 const [scale,setScale]=useState(1),[open,setOpen]=useState(false),[flow,setFlow]=useState('ticket');
 useEffect(()=>{if(!open)return;closeButton.current?.focus();const key=(e:KeyboardEvent)=>{if(e.key==='Escape'&&!document.querySelector('.flow-modal-backdrop')){e.preventDefault();setOpen(false)}};window.addEventListener('keydown',key);return()=>{window.removeEventListener('keydown',key);landing.current?.focus()}},[open]);
 useLayoutEffect(()=>{
  const observer=new ResizeObserver(([entry])=>setScale(entry.contentRect.width/1440));
  if(screen.current){setScale(screen.current.clientWidth/1440);observer.observe(screen.current)}
  return ()=>observer.disconnect();
 },[open]);
 return <main className="start-page"><div ref={landing} className="landing-scene" inert={open}><LandingScene onOpen={()=>setOpen(true)}/></div>{open&&<div className="prototype-overlay" role="dialog" aria-modal="true" aria-label="Прототип сервиса командировок" onClick={()=>setOpen(false)}><div className="prototype-stage" onClick={e=>e.stopPropagation()}><button ref={closeButton} className="prototype-close" aria-label="Закрыть прототип" onClick={()=>setOpen(false)}>×</button><aside className="prototype-flow"><label htmlFor="prototype-flow-select">Flow</label><select id="prototype-flow-select" value={flow} onChange={e=>setFlow(e.target.value)}><option value="ticket">Покупка билета</option><option value="edit">Редактирование поездки</option></select></aside><div className="tablet" aria-label="Макет планшета"><span className="camera"/><div ref={screen} className="tablet-screen"><div className="design-canvas" style={{transform:`scale(${scale})`}}><TripScreen key={flow} initialFlow={flow}/></div></div></div></div></div>}</main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
