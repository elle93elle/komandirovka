import React,{useState,useRef} from 'react';
import {hotelOptions,office} from './hotelData';
import './SearchScreens.css';
import DesignScrollbar from './DesignScrollbar';
export default function HotelResults({onChoose}){
 const [hover,setHover]=useState<number|null>(null),[detail,setDetail]=useState<number|null>(null);
 const [limit,setLimit]=useState(false),[breakfast,setBreakfast]=useState(false),[sorted,setSorted]=useState(false),[stars,setStars]=useState(true);
 const [zoom,setZoom]=useState(1),[pan,setPan]=useState({x:0,y:0});
 const drag=useRef<any>(null);
 const [mapWide,setMapWide]=useState(false);
 const mapPins=[{x:417,y:379,minutes:3},{x:253,y:249,minutes:5},{x:110,y:496,minutes:15},{x:442,y:240,minutes:7},{x:139,y:162,minutes:12},{x:376,y:172,minutes:9}];
 const distances=['100 м','250 м','1 км','600 м','500 м','1 км'];
 let indices=hotelOptions.map((_,i)=>i).filter(i=>!limit||!hotelOptions[i].overLimit);
 if(sorted)indices.sort((a,b)=>mapPins[a].minutes-mapPins[b].minutes);
 function focus(i:number){setHover(i)}
 return <>
 <section className="hotel-results" hidden={mapWide} aria-label="Отели">
  <div className="hotel-filters">
   <button aria-label="Сортировать отели по расстоянию" onClick={()=>setSorted(v=>!v)}><img src="./assets/b3244.svg" alt=""/></button>
   <button onClick={()=>setLimit(v=>!v)}><img src="./assets/8c3d8.svg" alt=""/>Фильтры</button>
   <button aria-pressed={sorted} onClick={()=>setSorted(v=>!v)}>До офиса <span>⌄</span></button>
   <button aria-pressed={breakfast} onClick={()=>setBreakfast(v=>!v)}>Завтрак</button>
   <button aria-pressed={stars} className={stars?'filter-active':''} onClick={()=>setStars(v=>!v)}>4 <img src="./assets/c3a22.svg" alt="звезды"/></button>
   <button aria-pressed={limit} onClick={()=>setLimit(v=>!v)}>В рамках лимита</button>
  </div>
  <div className="hotel-card-scroll"><div className="hotel-card-grid">
   {indices.map(i=>{const hotel=hotelOptions[i];return <button type="button" className="hotel-result-card" key={hotel.name} onMouseEnter={()=>focus(i)} onMouseLeave={()=>setHover(null)} onFocus={()=>focus(i)} onBlur={()=>setHover(null)} onClick={()=>setDetail(i)} aria-label={`Подробнее: ${hotel.name}`}>
    <div className="hotel-result-photo"><img src={hotel.image} alt={hotel.name}/><span className="photo-dots">•••••</span><span className="hotel-rating">{hotel.rating}</span>{hotel.overLimit&&<span className="hotel-over-limit">Выше лимита</span>}</div>
    <div className="hotel-result-info"><div className="hotel-result-heading"><h3>{hotel.name}</h3><span className="hotel-stars">4<img src="./assets/42cff.svg" alt="звезды"/></span></div>
     <div className="hotel-result-meta"><span><img src="./assets/7bd7d.svg" alt=""/>Завтрак</span><span><img src="./assets/6d790.svg" alt=""/>{distances[i]} от офиса</span></div>
    </div>
   </button>})}
  </div></div>
 </section>
 <DesignScrollbar target=".hotel-card-scroll" style={{right:34,top:187}} height={661}/>
 <section className={`kazan-map designed-map ${mapWide?'map-wide':''}`} aria-label="Карта отелей Казани" onPointerDown={e=>{if((e.target as HTMLElement).closest('button'))return;const rect=e.currentTarget.getBoundingClientRect();drag.current={x:e.clientX,y:e.clientY,pan,scale:rect.height/665};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(drag.current){const d=drag.current;setPan({x:d.pan.x+(e.clientX-d.x)/d.scale,y:d.pan.y+(e.clientY-d.y)/d.scale})}}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
  <div className="designed-map-scene" style={{transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom*(mapWide?1236/639:1)})`}}>
   <img className="designed-map-image" src="./assets/c2329.png" alt="Карта центра Казани" draggable={false}/>
   {indices.map(i=>{const hotel=hotelOptions[i],p=mapPins[i];return <button type="button" className="hotel-map-marker" data-active={hover===i} data-hotel={i} style={{left:p.x,top:p.y}} title={hotel.name} key={i} onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover(null)} onFocus={()=>setHover(i)} onBlur={()=>setHover(null)} onClick={()=>setDetail(i)}><img src={hover===i?'./assets/be7a7.svg':'./assets/fdb89.svg'} alt=""/>{p.minutes} мин</button>})}
   <span className="hotel-map-marker context-map-marker" style={{left:240,top:82}}><img src="./assets/fdb89.svg" alt=""/>15 мин</span>
   <span className="hotel-map-marker context-map-marker" style={{left:272,top:383}}><img src="./assets/fdb89.svg" alt=""/>2 мин</span>
   <button className="office-map-marker" style={{left:309,top:336}} title={office.address} onClick={()=>{setPan({x:0,y:0});setZoom(1)}}><img src="./assets/7ce4c.svg" alt=""/>Офис</button>
  </div>
  <button className="map-expand" aria-label={mapWide?'Показать карточки':'Развернуть карту'} onClick={()=>{setMapWide(v=>!v);setPan({x:0,y:0})}}><img src="./assets/e7584.svg" alt=""/></button>
  <div className="map-zoom"><button aria-label="Приблизить карту" disabled={zoom>=2} onClick={()=>setZoom(z=>Math.min(2,z+.25))}><img src="./assets/c709b.svg" alt=""/></button><button aria-label="Отдалить карту" disabled={zoom<=1} onClick={()=>setZoom(z=>Math.max(1,z-.25))}><img src="./assets/36fc8.svg" alt=""/></button></div>
 </section>
 {detail!==null&&<div className="hotel-detail-overlay" onClick={()=>setDetail(null)}><section className="hotel-detail" role="dialog" aria-modal="true" aria-label={hotelOptions[detail].name} onClick={e=>e.stopPropagation()}><button className="hotel-detail-close" aria-label="Закрыть описание отеля" onClick={()=>setDetail(null)}>×</button><img className="hotel-detail-photo" src={hotelOptions[detail].image} alt={hotelOptions[detail].name}/><h2>{hotelOptions[detail].name} <span>4 ★</span></h2><p>{hotelOptions[detail].address}</p><p>Завтрак включён · {distances[detail]} до офиса</p>{hotelOptions[detail].overLimit&&<p className="hotel-limit-note">Выше лимита · потребуется согласование</p>}<button className="hotel-select" onClick={()=>onChoose(detail)}>Выбрать отель</button></section></div>}
 </>;
}
