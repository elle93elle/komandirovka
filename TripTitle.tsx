import React, {useEffect, useRef, useState} from 'react';

export default function TripTitle({value,onChange}){
 const [editing,setEditing]=useState(false);
 const [draft,setDraft]=useState(value);
 const input=useRef<HTMLInputElement>(null);
 const cancelled=useRef(false);
 useEffect(()=>{if(editing){input.current?.focus();input.current?.select()}},[editing]);
 function commit(){
  if(cancelled.current)return;
  const title=draft.trim();
  if(title)onChange(title);
  setEditing(false);
 }
 function edit(){cancelled.current=false;setDraft(value);setEditing(true)}
 return <div className="trip-title" data-node-id="355:7585">
  {editing?<input ref={input} className="trip-title-input" aria-label="Название командировки" value={draft} maxLength={72} onChange={e=>setDraft(e.target.value)} onBlur={commit} onKeyDown={e=>{
   if(e.key==='Enter'){e.preventDefault();commit()}
   if(e.key==='Escape'){e.preventDefault();cancelled.current=true;setEditing(false)}
  }}/>:<h1 className="trip-title-text" title={value}>{value}</h1>}
  <button type="button" className="trip-title-edit" aria-label="Изменить название командировки" onClick={edit}><img alt="" src="./assets/pencil.svg" width="20" height="20"/></button>
 </div>;
}
