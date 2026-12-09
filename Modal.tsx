import React,{useEffect,useId,useRef} from 'react';
import './Flow.css';

export default function Modal({title,onClose,children,centered=false,variant='default'}:{variant?:string;centered?:boolean;title:string;onClose:()=>void;children:React.ReactNode}){
 const ref=useRef<HTMLElement>(null),id=useId(),close=useRef(onClose);
 close.current=onClose;
 useEffect(()=>{
  const previous=document.activeElement as HTMLElement;
  const backgrounds:Array<[HTMLElement,boolean]>=[];
  let branch=ref.current?.parentElement;
  while(branch?.parentElement&&!branch.classList.contains('design-canvas')){
   for(const sibling of branch.parentElement.children){if(sibling!==branch&&sibling instanceof HTMLElement){backgrounds.push([sibling,sibling.inert]);sibling.inert=true}}
   branch=branch.parentElement;
  }
  ref.current?.focus({preventScroll:true});
  const handle=(e:KeyboardEvent)=>{
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close.current()}
   if(e.key==='Tab'){
    const nodes=[...ref.current!.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input,select,textarea,[tabindex="0"]')];
    const first=nodes[0],last=nodes.at(-1);
    if(e.shiftKey&&(document.activeElement===first||document.activeElement===ref.current)){e.preventDefault();last?.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
   }
  };
  window.addEventListener('keydown',handle);
  return()=>{window.removeEventListener('keydown',handle);backgrounds.forEach(([element,inert])=>element.inert=inert);if(previous?.isConnected)previous.focus({preventScroll:true})};
 },[]);
 return <div className="flow-modal-backdrop" onClick={onClose}><section ref={ref} tabIndex={-1} className={`flow-modal ${centered?'flow-modal-centered':''} flow-modal-${variant}`} role="dialog" aria-modal="true" aria-labelledby={id} onClick={e=>e.stopPropagation()}><button className="flow-modal-close" aria-label="Закрыть окно" onClick={onClose}>{(variant==='limit'||variant==='submitted')?<img src="./assets/flow/14/de532.svg" width="20" height="20" alt=""/>:'×'}</button><h2 id={id}>{title}</h2>{children}</section></div>;
}
