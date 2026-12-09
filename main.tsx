import React, {useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import TripScreen from './TripScreen';
import './style.css';

function App(){
 const screen=useRef<HTMLDivElement>(null);
 const [scale,setScale]=useState(1);
 useLayoutEffect(()=>{
  const observer=new ResizeObserver(([entry])=>setScale(entry.contentRect.width/1440));
  if(screen.current)observer.observe(screen.current);
  return ()=>observer.disconnect();
 },[]);
 return <main className="presentation"><div className="tablet" aria-label="Макет планшета"><span className="camera"/><div ref={screen} className="tablet-screen"><div className="design-canvas" style={{transform:`scale(${scale})`}}><TripScreen/></div></div></div></main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
