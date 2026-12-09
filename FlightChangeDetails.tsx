import React from 'react';

type Snapshot={flight:{departure:string;arrival:string;returnDeparture:string;returnArrival:string};city:string;dates:string};

export function flightDates(dates:string){
 const parts=dates.split(/\s*[–—−]\s*|\s+-\s+/);
 if(parts.length!==2)return [dates,dates];
 const month=parts[1].match(/[а-яё]+/i)?.[0]??'';
 return parts.map(part=>/^\d+$/.test(part.trim())?`${part.trim()} ${month}`:part.replace(/\s+20\d{2}/g,'').trim());
}

export default function FlightChangeDetails({change}:{change:{before:Snapshot;after:Snapshot}}){
 return <div className="flight-change-details" aria-label="Изменения перелёта">
  {(['after','before'] as const).map(kind=>{
   const snapshot=change[kind],flight=snapshot.flight,dates=flightDates(snapshot.dates);
   return <div className={`flight-change-card flight-change-${kind}`} key={kind}>
    <span className="flight-change-label">{kind==='after'?'Стало':'Было'}</span>
    <div className="flight-change-routes">
     {[
      {route:`Москва – ${snapshot.city}`,date:dates[0],start:flight.departure,end:flight.arrival},
      {route:`${snapshot.city} – Москва`,date:dates[1],start:flight.returnDeparture,end:flight.returnArrival}
     ].map((route,index)=><div className="flight-change-route" key={index}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className={index?'flight-change-return':''}><path d="m21 10-7-2V3c0-1-.9-2-2-2s-2 1-2 2v5l-7 2v2l7-1v6l-2 1v2l4-1 4 1v-2l-2-1v-6l7 1z" fill="currentColor"/></svg>
      <div><strong>{route.route}</strong><span>{route.date}, {route.start} – {route.end}</span></div>
     </div>)}
    </div>
   </div>;
  })}
 </div>;
}
