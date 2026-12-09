import React,{useEffect,useRef} from 'react';
import DesignScrollbar from './DesignScrollbar';
export default function LongScreen({children,review=false,startTop=review?149:94}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const columns=Array.from(root.current!.querySelectorAll<HTMLElement>('[data-name="Content"]>div'));const clean=columns.map(el=>{const update=()=>{el.style.setProperty('--fade-top',el.scrollTop>1?'18px':'0px');el.style.setProperty('--fade-bottom',el.scrollTop+el.clientHeight<el.scrollHeight-1?'18px':'0px')};update();el.addEventListener('scroll',update);const observer=new ResizeObserver(update);observer.observe(el);return()=>{el.removeEventListener('scroll',update);observer.disconnect()}});return()=>clean.forEach(f=>f())},[]);
 return <div ref={root} className="search-screen long-flow"><div className="long-flow-scroll">{children}</div><DesignScrollbar target={'[data-name="Content"]>div:first-child'} style={{right:14,top:startTop}} height={872-startTop}/></div>
}
