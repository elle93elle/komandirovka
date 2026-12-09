import React, {useState} from 'react';
import './ManualBooking.css';

const airlines=['Победа','Utair','S7 Airlines','S7 Airlines'];

export default function ManualBooking({onOpen,selection,hotels,city,dates,onCityChange,onDatesChange,onSelection,onSkipChange}){

 const flight=selection.flight;
 const hotel=selection.hotel;
 const [skipped,setSkipped]=useState({flight:false,hotel:false});
 function open(kind:'flight'|'hotel'){if(!skipped[kind])onOpen(kind)}
 function toggleSkip(kind:'flight'|'hotel',checked:boolean){
  setSkipped(s=>({...s,[kind]:checked}));
  onSkipChange(kind,checked);
 }
 return <>
  <section className="manual-booking-grid" aria-label="Самостоятельный подбор">
   {(['flight','hotel'] as const).map(kind=>{
    const isFlight=kind==='flight',selected=isFlight?flight:hotel;
    return <article className={`manual-choice-card manual-choice-${kind}`} key={kind} data-skipped={skipped[kind]} aria-label={isFlight?'Авиаперелет':'Проживание'} data-node-id={isFlight?'358:1423':'358:1433'}>
     <img className="manual-card-glow" src={`./assets/manual/${isFlight?'d05b5.svg':'9f5df.svg'}`} width="400" height="281" alt="" aria-hidden="true"/>
     <h3 className="manual-choice-heading">{isFlight?'Авиаперелет':'Проживание'}</h3>
     <div className="manual-illustration" aria-hidden="true">
      {isFlight?<div className="manual-plane-crop"><img src="./assets/manual/6450c.png" alt=""/></div>:<>
       <img className="manual-hotel-shadow" src="./assets/manual/0f4d4.svg" width="218.6" height="47.6" alt=""/>
       <img className="manual-hotel-image" src="./assets/manual/f4e69.png" width="210" height="157" alt=""/>
      </>}
     </div>
     {selected!==null&&!skipped[kind]&&<p className="manual-selected-name">{isFlight?`${airlines[selected]} · ${dates}`:hotels[selected].name}</p>}
     <button className="manual-choice-button" type="button" disabled={skipped[kind]} onClick={()=>open(kind)}>
      {selected===null?(isFlight?'Выбрать перелет':'Выбрать отель'):(isFlight?'Изменить перелет':'Изменить отель')}
     </button>
     <label className="manual-skip"><input type="checkbox" checked={skipped[kind]} onChange={e=>toggleSkip(kind,e.target.checked)}/><span>{isFlight?'Перелет не требуется':'Проживание не требуется'}</span></label>
    </article>;
   })}
  </section>
 </>;
}
