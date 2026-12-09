import React,{useLayoutEffect,useRef,useState} from 'react';

/** Figma's quiet 4 × 79 px thumb, driven by the adjacent native scroll area. */
export default function DesignScrollbar({target,style,height=661}:{target:string;style:React.CSSProperties;height?:number}){
 const anchor=useRef<HTMLDivElement>(null),area=useRef<HTMLElement|null>(null);
 const [progress,setProgress]=useState(0),[canScroll,setCanScroll]=useState(true);
 useLayoutEffect(()=>{
  const root=anchor.current?.closest('.search-screen');
  const el=root?.querySelector<HTMLElement>(target);if(!el)return;area.current=el;
  const update=()=>{const max=el.scrollHeight-el.clientHeight;setCanScroll(max>1);setProgress(max>0?Math.max(0,Math.min(1,el.scrollTop/max)):0)};
  update();el.addEventListener('scroll',update,{passive:true});
  const resize=new ResizeObserver(update);resize.observe(el);for(const child of el.children)resize.observe(child);
  const mutation=new MutationObserver(update);mutation.observe(el,{childList:true,subtree:true});
  return()=>{el.removeEventListener('scroll',update);resize.disconnect();mutation.disconnect()};
 },[target]);
 return <div ref={anchor} className="design-scroll-track" style={{...style,height}} aria-hidden="true"><div className="design-scroll-thumb" style={{transform:`translateY(${progress*(height-79)}px)`,opacity:canScroll ? .6 : 0}} onPointerDown={e=>{
  const el=area.current;if(!el)return;e.preventDefault();const start=e.clientY,scroll=el.scrollTop,scale=anchor.current!.getBoundingClientRect().height/height;
  const move=(event:PointerEvent)=>{el.scrollTop=scroll+(event.clientY-start)/scale/(height-79)*(el.scrollHeight-el.clientHeight)};
  const end=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',end)};
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',end,{once:true});
 }}/></div>;
}
