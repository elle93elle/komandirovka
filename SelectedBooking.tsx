import React from 'react';
import {rooms,flightOptions} from './travelData';
const a=(name)=>'./assets/flow/7/'+name;
export default function SelectedBooking({kind,selection,hotels,dates}){
 if(kind==='flight'){
 const flight=selection.flightOverride??flightOptions[selection.flight];
 return <div className="selected-booking selected-flight"><div className="selected-flights">{[false,true].map(back=><div className="selected-flight-row" key={String(back)}><img className="selected-airline" src={back?flight.returnAirline:flight.airline} alt={back?'Аэрофлот':flight.name}/><div className="selected-flight-end"><strong>{back?flight.returnDeparture:flight.departure}</strong><span>{back?'Казань':'Москва'}</span><small>{back?'11 дек, вт':'8 дек, вт'}</small></div><div className="selected-flight-path"><div><span/>✈<span/></div><small>{back?'1 ч 50 мин':'1 ч 40 мин'}</small></div><div className="selected-flight-end selected-flight-arrival"><strong>{back?flight.returnArrival:flight.arrival}</strong><span>{back?'Москва':'Казань'}</span><small>{back?'11 дек, вт':'8 дек, вт'}</small></div></div>)}</div><p className="selected-baggage"><img src="./assets/flow/7/44298.svg" width="20" height="20" alt=""/>{flight.baggage}</p></div>;
 }
 const hotel=hotels[selection.hotel],room=rooms[selection.room??0];
 return <div className="selected-booking selected-stay"><img className="selected-stay-photo" src={hotel.image} alt={hotel.name}/><div className="selected-stay-heading"><h4>{hotel.name}</h4><span>4<img src="./assets/flow/5/42cff.svg" alt="звезды"/></span></div><p className="selected-room-name">{room.summary}</p><div className="selected-stay-meta"><span><img src="./assets/flow/5/7bd7d.svg" alt=""/>Завтрак включен</span><span><img src="./assets/flow/5/6d790.svg" alt=""/>{hotel.distance} от офиса</span></div></div>;
}
