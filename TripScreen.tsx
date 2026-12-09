import FlightChangeDetails from './FlightChangeDetails';
import {NotificationContext,NotificationPopover} from "./Notifications";
import {ProfileActions} from "./Notifications";
import TripList from './TripList';
import React, {useState, useRef, useEffect} from 'react';
import ReelMotion from './ReelMotion';
import {playSpinSound} from './spinSound';
import TripTitle from './TripTitle';
import BookingModeSwitch from './BookingModeSwitch';
import ManualBooking from './ManualBooking';
import TripReview from './TripReview';
import TripDetails from './TripDetails';
import Modal from './Modal';
import {rooms,flightOptions,bundleOptions} from './travelData';
import AllVariants from './AllVariants';
import FlightSearch from './FlightSearch';
import HotelSearch from './HotelSearch';
import {hotelOptions} from './hotelData';
const assetPathPrefix = "./assets/flow/1";
import { ShaderEffect } from "@figma/expressive-components";
import { setup as setupCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d, render as renderCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d, manifest as manifestCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d } from "./lib/custom-effects/CodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d";
const machineBody = "./assets/machine-body.png";
const machineLeverUp = "./assets/lever-up.png";
const machineLeverDown = "./assets/lever-down.png";
const imgRectangle73 = `${assetPathPrefix}/2362f.png`;
const imgRectangle74 = "./assets/flow/5/3ec96.png";
const imgEllipse8 = `${assetPathPrefix}/5973f.png`;
const imgEllipse9 = `${assetPathPrefix}/99252.png`;
const imgEllipse10 = `${assetPathPrefix}/c4b8e.png`;
const imgRectangle75 = `${assetPathPrefix}/74d2b.png`;
const imgEllipse11 = `${assetPathPrefix}/6dda6.png`;
const imgLogo = `${assetPathPrefix}/ec5a4.svg`;
const imgGroup = `${assetPathPrefix}/6f7a0.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/31c55.svg`;
const imgFrame35 = `${assetPathPrefix}/2526a.svg`;
const imgGroup1 = `${assetPathPrefix}/ff1c3.svg`;
const imgEllipse20 = `${assetPathPrefix}/d5cd8.svg`;
const imgEllipse21 = `${assetPathPrefix}/cc9df.svg`;
const imgFrame = `${assetPathPrefix}/8cbd0.svg`;
const imgFrame1 = `${assetPathPrefix}/624f0.svg`;
const imgFrame2 = `${assetPathPrefix}/956e9.svg`;
const imgFrame1948754815 = `${assetPathPrefix}/c3ea9.svg`;
const imgFrame1948754816 = `${assetPathPrefix}/1e2b8.svg`;
const imgFrame3 = `${assetPathPrefix}/c1933.svg`;
const imgCiClock = `${assetPathPrefix}/18b5a.svg`;
const imgFrame36 = `${assetPathPrefix}/810ef.svg`;
const imgFrame4 = `${assetPathPrefix}/29897.svg`;

function ReelCard({item}) {return (<div className="bg-white content-stretch flex gap-[12px] items-center pl-[18px] pr-[20px] py-[18px] relative rounded-[24px] shrink-0 w-full">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
                <div className="h-[96px] relative rounded-[20px] shrink-0 w-[144px]">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={item.image} />
                </div>
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
                  <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-[142px]">
                    <p className="hotel-name [word-break:break-word] flex-[1_0_0] font-['Neue_Haas_Unica:Medium'] leading-[1.2] min-w-px not-italic overflow-hidden relative text-[#333] text-[14px] text-ellipsis">{item.name}</p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[16px] items-center px-[6px] relative rounded-[80.337px] shrink-0 w-[32px]" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap">
                        4
                      </p>
                      <div className="relative shrink-0 size-[12.854px]" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[130.949px]" data-name="Characteristics">
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                      <div className="relative shrink-0 size-[16px]" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap">
                        Завтрак включен
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                      <div className="relative shrink-0 size-[16px]" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap">{item.dist}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center self-stretch">
                <div className="bg-[#f1f6f8] h-full relative shrink-0 w-px" />
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="Flights">
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Flight">
                  <div className="opacity-[0.9] relative shrink-0 size-[20px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={item.airline} width="20" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative">
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[56px]">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]">{item.departure}</p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap">
                        Москва
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap">
                        8 дек, вт
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4.82px] items-center min-w-px relative self-stretch">
                      <div className="h-[12px] relative shrink-0 w-[84px]">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754815} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center whitespace-nowrap">
                        1 ч 40 мин
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-end not-italic relative shrink-0 text-right w-[56px]">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]">{item.arrival}</p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap">
                        Казань
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Flight">
                  <div className="opacity-[0.9] relative shrink-0 size-[20px]">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={imgEllipse9} width="20" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative">
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[56px]">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]">
                        17:20
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap">
                        Казань
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap">
                        11 дек, вт
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4.82px] items-center min-w-px relative self-stretch">
                      <div className="h-[12px] relative shrink-0 w-[84px]">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754816} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center whitespace-nowrap">
                        1 ч 50 мин
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-end not-italic relative shrink-0 text-right w-[56px]">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]">
                        19:10
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap">
                        Москва
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap">
                        11 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>);}

export default function TripScreen({initialFlow='ticket'}) {
 const [tripTitle,setTripTitle]=useState(()=>{try{return localStorage.getItem('tbank-trip-name')||'Новая командировка'}catch{return 'Новая командировка'}});
 const [mode,setMode]=useState<'auto'|'manual'>('auto');
 const [screen,setScreen]=useState<'variants'|'flight'|'hotel'|'review'|'trip'|'list'|'edit'|null>(initialFlow!=='ticket'?'list':null);
 const [tripCity,setTripCity]=useState('Казань');
 const [tripDates,setTripDates]=useState('8 – 11 дек');
 const [officeTime,setOfficeTime]=useState('11:00');
 const [project,setProject]=useState('Развитие корпоративного портала');
 const [returnTo,setReturnTo]=useState<'review'|'trip'|'edit'|null>(null);
 const [unavailable,setUnavailable]=useState(initialFlow==='unavailable'),[unread,setUnread]=useState(initialFlow==='unavailable'),[noticeOpen,setNoticeOpen]=useState(false);
 const savedEdits=useRef(new Map()),pendingEdits=useRef(new Map());
 const flightChanges=useRef(new Map());
 const [editingIndex,setEditingIndex]=useState(0),[lastChangeEvent,setLastChangeEvent]=useState('Изменен перелет');
 const [editingTrip,setEditingTrip]=useState(false),[baseline,setBaseline]=useState<any>(null),[resubmitted,setResubmitted]=useState(false),[limitReason,setLimitReason]=useState('');
 const [validation,setValidation]=useState('');
 const [popup,setPopup]=useState<null|'submitted'|'history'|'flight'|'hotel'|'order'|'limit'>(null);
 const [manualSelection,setManualSelection]=useState({flight:null,hotel:null,room:null,flightOverride:null,skipFlight:false,skipHotel:false});
 function renameTrip(title){setTripTitle(title);try{localStorage.setItem('tbank-trip-name',title)}catch{}}

 const [purpose,setPurpose]=useState('Встреча с командой разработки');
 const [chip,setChip]=useState('Встреча с командой');
 const [spinning,setSpinning]=useState(false);
 const [leverDown,setLeverDown]=useState(false);
 const [showReel,setShowReel]=useState(false);
 const busy=useRef(false);
 const playback=useRef<ReturnType<typeof playSpinSound>|null>(null);
 const timers=useRef<ReturnType<typeof setTimeout>[]>([]);
 useEffect(()=>()=>{timers.current.forEach(clearTimeout);playback.current?.stop()},[]);
 const [hotel,setHotel]=useState(0);
 const [selectedBundle,setSelectedBundle]=useState<number|null>(null);

 const hotels=[
  {name:'Venera Kazan City Hotel',image:imgRectangle73,dist:'100 м от офиса',airline:imgEllipse10,departure:'07:40',arrival:'09:20'},
  {name:'Миллениум Панорама',image:imgRectangle75,dist:'500 м от офиса',airline:imgEllipse11,departure:'06:55',arrival:'08:35'},
  {name:'DION INN Hotel',image:imgRectangle74,dist:'250 м от офиса',airline:imgEllipse8,departure:'07:30',arrival:'09:10'}
 ];
 const bundle=selectedBundle===null?null:bundleOptions[selectedBundle];
 const activeHotel=bundle?{...hotels[hotel],...bundle,...hotelOptions[bundle.hotelIndex],dist:hotelOptions[bundle.hotelIndex].distance+' от офиса'}:hotels[hotel];
 function spin(){
  if(busy.current)return;
  setSelectedBundle(null);
  busy.current=true;setSpinning(true);setLeverDown(true);
  playback.current?.stop();playback.current=playSpinSound();
  timers.current.push(setTimeout(()=>setShowReel(true),220));
 }
 function finishSpin(){
  setHotel(h=>(h+1)%3);setShowReel(false);setLeverDown(false);
  timers.current.push(setTimeout(()=>{setSpinning(false);busy.current=false;playback.current?.stop();playback.current=null},560));
 }



 const pickedHotel=mode==='manual'?hotelOptions[manualSelection.hotel??0]:hotelOptions[bundle?.hotelIndex??[0,4,1][hotel]];
 const pickedFlight=mode==='manual'?(manualSelection.flightOverride??flightOptions[manualSelection.flight??0]):{...flightOptions[0],...activeHotel};
 const trip={id:'D4BE07F3',title:tripTitle==='Новая командировка'?'Командировка в '+tripCity:tripTitle,city:tripCity,dates:tripDates,officeTime,project,purpose,hotel:pickedHotel,flight:pickedFlight,room:rooms[mode==='manual'?(manualSelection.room??0):0],skipFlight:mode==='manual'&&manualSelection.skipFlight,skipHotel:mode==='manual'&&manualSelection.skipHotel};
 const currentDraft={flight:manualSelection.flight,hotel:manualSelection.hotel,room:manualSelection.room,skipFlight:manualSelection.skipFlight,skipHotel:manualSelection.skipHotel,city:tripCity,dates:tripDates,project,purpose,title:tripTitle,officeTime,needsFlightReplacement:unavailable&&editingIndex===0};
 const editChanged=editingTrip&&baseline!==null&&JSON.stringify(currentDraft)!==JSON.stringify(baseline);
 const changedEvent=baseline&&(manualSelection.flight!==baseline.flight||currentDraft.needsFlightReplacement!==baseline.needsFlightReplacement)?'Изменен перелет':baseline&&(manualSelection.hotel!==baseline.hotel||manualSelection.room!==baseline.room)?'Изменено проживание':'Изменены данные поездки';
 const history=resubmitted?[["Заявка отправлена на повторное согласование","Сегодня, 14:15"],[lastChangeEvent,"Сегодня, 14:05"]]:editChanged?[[changedEvent,"Сейчас"],["Командировка согласована","Сегодня, 14:05"]]:[["Командировка согласована","Вчера, 14:33"],["Заявка отправлена на согласование","Вчера, 12:08"]];
 function openEdit(index=0){
  setEditingIndex(index);const pending=pendingEdits.current.get(index);if(pending){const d=pending.draft;setEditingTrip(true);setResubmitted(false);setTripCity(d.city);setTripDates(d.dates);setTripTitle(d.title);setProject(d.project);setPurpose(d.purpose);setOfficeTime(d.officeTime);setMode('manual');setManualSelection(pending.selection);setBaseline(pending.baseline);setReturnTo(null);setScreen('edit');return}const saved=savedEdits.current.get(index);if(saved){const d=saved.draft;setEditingTrip(true);setResubmitted(true);setLastChangeEvent(saved.event);setTripCity(d.city);setTripDates(d.dates);setTripTitle(d.title);setProject(d.project);setPurpose(d.purpose);setOfficeTime(d.officeTime);setMode('manual');setManualSelection(saved.selection);setBaseline(d);setReturnTo(null);setScreen('edit');return}
  const second=index===1,city=second?'Екатеринбург':'Казань',name=second?'Встреча с партнерами':'Командировка в Казань',dates=second?'2 дек 2026 – 4 дек 2026':'8 дек 2026 – 11 дек 2026',projectName=second?'Партнерская программа':'Развитие корпоративного портала',goal=second?'Обсуждение условий сотрудничества':'Встреча с командой разработки';
  setEditingTrip(true);setResubmitted(false);setLimitReason('');setTripCity(city);setTripDates(dates);setTripTitle(name);setProject(projectName);setPurpose(goal);setOfficeTime('11:00');setMode('manual');setManualSelection({flight:0,hotel:0,room:0,flightOverride:null,skipFlight:false,skipHotel:false});setBaseline({flight:0,hotel:0,room:0,skipFlight:false,skipHotel:false,city,dates,project:projectName,purpose:goal,title:name,officeTime:'11:00',needsFlightReplacement:unavailable&&index===0});setReturnTo(null);setScreen('edit');
 }
 function chooseFlight(i){
  const replacement=initialFlow==='unavailable'&&editingIndex===0;
  const selection={...manualSelection,flight:i,flightOverride:null,skipFlight:false};
  const draft={...currentDraft,flight:i,skipFlight:false,needsFlightReplacement:replacement?false:currentDraft.needsFlightReplacement};
  if(editingTrip&&(i!==manualSelection.flight||currentDraft.needsFlightReplacement)){
   const previous=flightChanges.current.get(editingIndex);
   const before=!resubmitted&&pendingEdits.current.has(editingIndex)&&previous?previous.before:{flight:{...pickedFlight},city:tripCity,dates:tripDates};
   flightChanges.current.set(editingIndex,{before,after:{flight:{...flightOptions[i]},city:tripCity,dates:tripDates}});
   pendingEdits.current.set(editingIndex,{draft,selection,baseline});
  }
  if(replacement){setUnavailable(false);setUnread(false);setNoticeOpen(false);setResubmitted(false)}
  if(editingTrip&&i!==manualSelection.flight)setResubmitted(false);
  setManualSelection(selection);setScreen(returnTo);setReturnTo(null);
 }
 function newTrip(){setEditingTrip(false);setResubmitted(false);setScreen(null);setReturnTo(null);setMode('auto');setTripTitle('Новая командировка');setTripCity('Казань');setTripDates('8 – 11 дек');setOfficeTime('11:00');setProject('Развитие корпоративного портала');setManualSelection({flight:null,hotel:null,room:null,flightOverride:null,skipFlight:false,skipHotel:false})}
 function saveSubmission(){pendingEdits.current.delete(editingIndex);setLastChangeEvent(changedEvent);setResubmitted(true);setBaseline(currentDraft);savedEdits.current.set(editingIndex,{draft:currentDraft,selection:manualSelection,event:changedEvent});setPopup('submitted')}
 function submitEdit(){if(!editChanged)return;if(!trip.skipFlight&&trip.flight.overLimit){setPopup('limit');return}saveSubmission()}
 function next(){
  if(!tripCity.trim()||!tripDates.trim()){setValidation('Заполните город и даты поездки');return}
  if(mode==='manual'&&(!manualSelection.skipFlight&&manualSelection.flight===null||!manualSelection.skipHotel&&manualSelection.hotel===null)){setValidation('Выберите перелёт и отель или отметьте, что они не требуются');return}
  if(editingTrip&&editChanged)setResubmitted(false);setValidation('');setScreen(editingTrip?'edit':'review');
 }
 function edit(kind){
  if(editingTrip&&screen==='trip'){setBaseline(currentDraft)}
  setReturnTo(editingTrip?'edit':screen==='trip'?'trip':'review');
  if(kind==='form'){setScreen(null);return}
  if(mode==='auto')setManualSelection({flight:0,hotel:hotelOptions.indexOf(pickedHotel),room:0,flightOverride:pickedFlight,skipFlight:false,skipHotel:false});
  setMode('manual');setScreen(kind);
 }
 function closePopup(){if(popup==='submitted')setScreen('trip');setPopup(null)}

  return (
    <NotificationContext.Provider value={{open:noticeOpen,unread,hasIssue:unavailable,onToggle:()=>setNoticeOpen(v=>!v),onRead:()=>{setUnread(false);setNoticeOpen(false)},onClose:()=>setNoticeOpen(false),onReplace:()=>{openEdit(0);setUnread(false);setNoticeOpen(false);setReturnTo('edit');setScreen('flight')}}}>
    <div className="bg-[#f9fafa] overflow-clip relative rounded-[32px] size-full" data-node-id="350:5716" data-name="1" onClickCapture={e=>{if((e.target as HTMLElement).closest('[data-nav-trips]')){setPopup(null);setNoticeOpen(false);setScreen('list');setReturnTo(null)}}}>
    <div inert={screen!==null} style={{display:"contents",visibility:screen?'hidden':'visible'}}>
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.12)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="350:5717" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="350:5718" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="350:5719" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="350:5722" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="350:5723" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="350:5724" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="350:5725" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="350:5729" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="350:5730">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="350:5731">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="350:5736" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="350:5737" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="350:5741" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="350:5742" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="350:5753" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="350:5754" data-name="Bread crumbs">
          <button type="button" data-nav-trips="true" className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="350:5755">Мои командировки</button>
          <div className="relative shrink-0 size-[16px]" data-node-id="350:5756">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="350:5760">{tripTitle}</p>
        </div>
        <ProfileActions/>
      </div>
      <div className="absolute bg-[#fbfdff] h-[778px] left-[136px] overflow-clip rounded-[28px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.12)] top-[94px] w-[1276px]"  data-node-id="350:5771">
        <div className="absolute flex h-[497.501px] items-center justify-center left-[-887px] top-[597px] w-[1714.873px]" data-node-id="350:5772">
          <div className="flex-none rotate-[-1.57deg]">
            <div className="h-[450.915px] relative w-[1703.136px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse20} />
            </div>
          </div>
        </div>
        <div className="absolute flex h-[611.544px] items-center justify-center left-[541px] top-[-370px] w-[1718.005px]" data-node-id="350:5773">
          <div className="flex-none rotate-[-1.57deg]">
            <div className="h-[565.001px] relative w-[1703.136px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse21} />
            </div>
          </div>
        </div>
        <div className="automatic-booking" hidden={mode!=='auto'}>
        <div className="absolute h-[454px] left-[474px] top-[70px] w-[785px]" data-node-id="350:5774" data-lever-down={leverDown} data-name="Глянцевый игровой автомат с рычагом2 1">
          <div className="machine-lever-assembly" aria-hidden="true">
            <img alt="" className="machine-lever-mount machine-lever-mount-up" src={machineLeverUp} width="104" height="322" />
            <img alt="" className="machine-lever-mount machine-lever-mount-down" src={machineLeverDown} width="104" height="322" />
            <img alt="" className="machine-lever-shaft-up" src={machineLeverUp} width="104" height="322" />
            <img alt="" className="machine-lever-shaft-down" src={machineLeverDown} width="104" height="322" />
            <img alt="" className="machine-lever-ball machine-lever-ball-up" src={machineLeverUp} width="104" height="322" />
            <img alt="" className="machine-lever-ball machine-lever-ball-down" src={machineLeverDown} width="104" height="322" />
          </div>
          <button type="button" className="lever-trigger" aria-label="Крутить рычаг" onClick={spin} disabled={spinning}/>
          <img alt="" className="machine-body" src={machineBody} width="743" height="426" />
        </div>
        <div className="trip-reel absolute h-[278px] left-[560px] overflow-clip rounded-[40px] top-[156px] w-[582px]" data-node-id="350:5775">
          <div className="trip-reel-rest items-end" data-node-id="350:5776" style={{visibility:showReel?"hidden":"visible"}}>
            <ShaderEffect className="relative shrink-0 w-[582px]" data-node-id="350:5777" shaders={[{ setup: setupCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d, render: renderCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d, params: { opacity: 45, perspective: 0.25999999046325684, angle: 14 }, manifest: manifestCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d }]}>
              <div className="bg-white content-stretch flex gap-[12px] items-center pl-[18px] pr-[20px] py-[18px] relative rounded-[24px] w-[582px]">
                <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="350:5778">
                  <div className="h-[96px] relative rounded-[20px] shrink-0 w-[144px]" data-node-id="350:5779">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[20px]">
                      <img alt="" className="absolute max-w-none object-cover rounded-[20px] size-full" src={imgRectangle73} />
                      <div className="absolute inset-0 overflow-hidden rounded-[20px]">
                        <img alt="" className="absolute h-[118.74%] left-[-2.77%] max-w-none top-[0.01%] w-[105.55%]" src={hotels[(hotel+2)%3].image} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="350:5780">
                    <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-[142px]" data-node-id="350:5781">
                      <p className="hotel-name [word-break:break-word] flex-[1_0_0] font-['Neue_Haas_Unica:Medium'] leading-[1.2] min-w-px not-italic overflow-hidden relative text-[#333] text-[14px] text-ellipsis" data-node-id="350:5782">{hotels[(hotel+2)%3].name}</p>
                      <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[16px] items-center px-[6px] relative rounded-[80.337px] shrink-0 w-[32px]" data-node-id="350:5783" data-name="Stars">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5784">
                          4
                        </p>
                        <div className="relative shrink-0 size-[12.854px]" data-node-id="350:5785" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[130.949px]" data-node-id="350:5787" data-name="Characteristics">
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="350:5788">
                        <div className="relative shrink-0 size-[16px]" data-node-id="350:5789" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                        </div>
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5793">
                          Завтрак включен
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="350:5794">
                        <div className="relative shrink-0 size-[16px]" data-node-id="350:5795" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                        </div>
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5797">{hotels[(hotel+2)%3].dist}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row items-center self-stretch" data-node-id="350:5798">
                  <div className="bg-[#f1f6f8] h-full relative shrink-0 w-px" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="350:5799" data-name="Flights">
                  <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="350:5800" data-name="Flight">
                    <div className="opacity-[0.9] relative shrink-0 size-[20px]" data-node-id="350:5801">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={hotels[(hotel+2)%3].airline} width="20" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="350:5802">
                      <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[56px]" data-node-id="350:5803">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5804">{hotels[(hotel+2)%3].departure}</p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5805">
                          Москва
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5806">
                          8 дек, вт
                        </p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4.82px] items-center min-w-px relative self-stretch" data-node-id="350:5807">
                        <div className="h-[12px] relative shrink-0 w-[84px]" data-node-id="350:5808">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754815} />
                        </div>
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center whitespace-nowrap" data-node-id="350:5814">
                          1 ч 40 мин
                        </p>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col items-end not-italic relative shrink-0 text-right w-[56px]" data-node-id="350:5815">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5816">{hotels[(hotel+2)%3].arrival}</p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5817">
                          Казань
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5818">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="350:5819" data-name="Flight">
                    <div className="opacity-[0.9] relative shrink-0 size-[20px]" data-node-id="350:5820">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={imgEllipse9} width="20" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="350:5821">
                      <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[56px]" data-node-id="350:5822">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5823">
                          17:20
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5824">
                          Казань
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5825">
                          11 дек, вт
                        </p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4.82px] items-center min-w-px relative self-stretch" data-node-id="350:5826">
                        <div className="h-[12px] relative shrink-0 w-[84px]" data-node-id="350:5827">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754816} />
                        </div>
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center whitespace-nowrap" data-node-id="350:5833">
                          1 ч 50 мин
                        </p>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col items-end not-italic relative shrink-0 text-right w-[56px]" data-node-id="350:5834">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5835">
                          19:10
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5836">
                          Москва
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5837">
                          11 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ShaderEffect>
            <div className="bg-white content-stretch flex gap-[12px] items-center pl-[18px] pr-[20px] py-[18px] relative rounded-[24px] shrink-0 w-full" data-node-id="350:5838">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="350:5839">
                <div className="h-[96px] relative rounded-[20px] shrink-0 w-[144px]" data-node-id="350:5840">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={activeHotel.image} />
                </div>
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="350:5841">
                  <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-[142px]" data-node-id="350:5842">
                    <p className="hotel-name [word-break:break-word] flex-[1_0_0] font-['Neue_Haas_Unica:Medium'] leading-[1.2] min-w-px not-italic overflow-hidden relative text-[#333] text-[14px] text-ellipsis" data-node-id="350:5843">{activeHotel.name}</p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[16px] items-center px-[6px] relative rounded-[80.337px] shrink-0 w-[32px]" data-node-id="350:5844" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5845">
                        4
                      </p>
                      <div className="relative shrink-0 size-[12.854px]" data-node-id="350:5846" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[130.949px]" data-node-id="350:5848" data-name="Characteristics">
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="350:5849">
                      <div className="relative shrink-0 size-[16px]" data-node-id="350:5850" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5854">
                        Завтрак включен
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="350:5855">
                      <div className="relative shrink-0 size-[16px]" data-node-id="350:5856" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5858">{activeHotel.dist}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row items-center self-stretch" data-node-id="350:5859">
                <div className="bg-[#f1f6f8] h-full relative shrink-0 w-px" />
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="350:5860" data-name="Flights">
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="350:5861" data-name="Flight">
                  <div className="opacity-[0.9] relative shrink-0 size-[20px]" data-node-id="350:5862">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={activeHotel.airline} width="20" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="350:5863">
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[56px]" data-node-id="350:5864">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5865">{activeHotel.departure}</p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5866">
                        Москва
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5867">
                        8 дек, вт
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4.82px] items-center min-w-px relative self-stretch" data-node-id="350:5868">
                      <div className="h-[12px] relative shrink-0 w-[84px]" data-node-id="350:5869">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754815} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center whitespace-nowrap" data-node-id="350:5875">
                        1 ч 40 мин
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-end not-italic relative shrink-0 text-right w-[56px]" data-node-id="350:5876">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5877">{activeHotel.arrival}</p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5878">
                        Казань
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5879">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="350:5880" data-name="Flight">
                  <div className="opacity-[0.9] relative shrink-0 size-[20px]" data-node-id="350:5881">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={bundle?.returnAirline??imgEllipse9} width="20" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="350:5882">
                    <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[56px]" data-node-id="350:5883">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5884">
                        {bundle?.returnDeparture??'17:20'}
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5885">
                        Казань
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5886">
                        11 дек, вт
                      </p>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4.82px] items-center min-w-px relative self-stretch" data-node-id="350:5887">
                      <div className="h-[12px] relative shrink-0 w-[84px]" data-node-id="350:5888">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754816} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center whitespace-nowrap" data-node-id="350:5894">
                        1 ч 50 мин
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-end not-italic relative shrink-0 text-right w-[56px]" data-node-id="350:5895">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5896">
                        {bundle?.returnArrival??'19:10'}
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5897">
                        Москва
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5898">
                        11 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ShaderEffect className="relative shrink-0 w-[582px]" data-node-id="350:5899" shaders={[{ setup: setupCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d, render: renderCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d, params: { opacity: 45, perspective: 0.25999999046325684, angle: -14 }, manifest: manifestCodeComponentId_b1088dfc8aac18238bdf297986cd9bd79cb1a91d_41bf3a05cd242f2f08161b465bb9c6f8bcf8675d }]}>
              <div className="bg-white content-stretch flex gap-[12px] items-center pl-[18px] pr-[20px] py-[18px] relative rounded-[24px] w-[582px]">
                <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="350:5900">
                  <div className="h-[96px] relative rounded-[20px] shrink-0 w-[144px]" data-node-id="350:5901">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[20px]">
                      <img alt="" className="absolute max-w-none object-cover rounded-[20px] size-full" src={imgRectangle73} />
                      <img alt="" className="absolute max-w-none object-cover rounded-[20px] size-full" src={hotels[(hotel+1)%3].image} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="350:5902">
                    <div className="content-stretch flex gap-[6px] items-start relative shrink-0 w-[142px]" data-node-id="350:5903">
                      <p className="hotel-name [word-break:break-word] flex-[1_0_0] font-['Neue_Haas_Unica:Medium'] leading-[1.2] min-w-px not-italic overflow-hidden relative text-[#333] text-[14px] text-ellipsis" data-node-id="350:5904">{hotels[(hotel+1)%3].name}</p>
                      <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[16px] items-center px-[6px] relative rounded-[80.337px] shrink-0 w-[32px]" data-node-id="350:5905" data-name="Stars">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5906">
                          4
                        </p>
                        <div className="relative shrink-0 size-[12.854px]" data-node-id="350:5907" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[130.949px]" data-node-id="350:5909" data-name="Characteristics">
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="350:5910">
                        <div className="relative shrink-0 size-[16px]" data-node-id="350:5911" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                        </div>
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5915">
                          Завтрак включен
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="350:5916">
                        <div className="relative shrink-0 size-[16px]" data-node-id="350:5917" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                        </div>
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="350:5919">{hotels[(hotel+1)%3].dist}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row items-center self-stretch" data-node-id="350:5920">
                  <div className="bg-[#f1f6f8] h-full relative shrink-0 w-px" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-node-id="350:5921" data-name="Flights">
                  <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="350:5922" data-name="Flight">
                    <div className="opacity-[0.9] relative shrink-0 size-[20px]" data-node-id="350:5923">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={hotels[(hotel+1)%3].airline} width="20" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="350:5924">
                      <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[56px]" data-node-id="350:5925">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5926">{hotels[(hotel+1)%3].departure}</p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5927">
                          Москва
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5928">
                          8 дек, вт
                        </p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4.82px] items-center min-w-px relative self-stretch" data-node-id="350:5929">
                        <div className="h-[12px] relative shrink-0 w-[84px]" data-node-id="350:5930">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754815} />
                        </div>
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center whitespace-nowrap" data-node-id="350:5936">
                          1 ч 40 мин
                        </p>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col items-end not-italic relative shrink-0 text-right w-[56px]" data-node-id="350:5937">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5938">{hotels[(hotel+1)%3].arrival}</p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5939">
                          Казань
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5940">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="350:5941" data-name="Flight">
                    <div className="opacity-[0.9] relative shrink-0 size-[20px]" data-node-id="350:5942">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" height="20" src={imgEllipse9} width="20" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] items-start min-w-px relative" data-node-id="350:5943">
                      <div className="[word-break:break-word] content-stretch flex flex-col items-start not-italic relative shrink-0 w-[56px]" data-node-id="350:5944">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5945">
                          17:20
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5946">
                          Казань
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5947">
                          11 дек, вт
                        </p>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4.82px] items-center min-w-px relative self-stretch" data-node-id="350:5948">
                        <div className="h-[12px] relative shrink-0 w-[84px]" data-node-id="350:5949">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754816} />
                        </div>
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center whitespace-nowrap" data-node-id="350:5955">
                          1 ч 50 мин
                        </p>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col items-end not-italic relative shrink-0 text-right w-[56px]" data-node-id="350:5956">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[1.1] min-w-full relative shrink-0 text-[#333] text-[14px] w-[min-content]" data-node-id="350:5957">
                          19:10
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[12px] whitespace-nowrap" data-node-id="350:5958">
                          Москва
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] whitespace-nowrap" data-node-id="350:5959">
                          11 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ShaderEffect>
          </div>
          <ReelMotion active={showReel} hotels={hotels} selected={hotel} onComplete={finishSpin} clock={()=>playback.current?.phase()} Card={ReelCard}/>
        </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[24px] h-[522px] items-start left-[36px] top-[36px] w-[416px]" data-node-id="350:5960">
          <TripTitle value={tripTitle} onChange={renameTrip}/>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px relative w-full" data-node-id="350:5962" data-name="Form">
            <div className="bg-[#f2f4f7] content-stretch flex flex-col items-start px-[16px] py-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="350:5963" data-name="From">
              <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="350:5964">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Neue_Haas_Unica:Regular'] gap-[2px] items-start leading-[1.2] min-w-px not-italic relative" data-node-id="350:5965">
                  <p className="relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="350:5966">
                    Город
                  </p>
                  <input className="relative shrink-0 text-[#333] text-[16px] w-full trip-input" data-node-id="350:5967" aria-label="Город" value={tripCity} onChange={e=>setTripCity(e.target.value)}/>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="350:5968">
              <div className="bg-[#f2f4f7] content-stretch flex flex-col items-start justify-center px-[16px] py-[10px] relative rounded-[16px] shrink-0 w-[202px]" data-node-id="350:5969">
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="350:5970">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Neue_Haas_Unica:Regular'] gap-[2px] items-start justify-center leading-[1.2] min-w-px not-italic relative" data-node-id="350:5971">
                    <p className="min-w-full relative shrink-0 text-[#79818c] text-[14px] w-[min-content]" data-node-id="350:5972">
                      Даты
                    </p>
                    <input className="relative shrink-0 text-[#333] text-[16px] whitespace-nowrap trip-input" data-node-id="350:5973" aria-label="Даты" readOnly={!editingTrip} tabIndex={editingTrip?0:-1} value={tripDates} onChange={e=>setTripDates(e.target.value)}/>
                  </div>
                  <div className="relative shrink-0 size-[24px]" data-node-id="350:5974" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
                  </div>
                </div>
              </div>
              <div className="bg-[#f2f4f7] content-stretch flex flex-col items-start justify-center px-[16px] py-[10px] relative rounded-[16px] shrink-0 w-[202px]" data-node-id="350:5976">
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="350:5977">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Neue_Haas_Unica:Regular'] gap-[2px] items-start justify-center leading-[1.2] min-w-px not-italic relative" data-node-id="350:5978">
                    <p className="min-w-full relative shrink-0 text-[#79818c] text-[14px] w-[min-content]" data-node-id="350:5979">
                      В офис к
                    </p>
                    <input className="relative shrink-0 text-[#333] text-[16px] whitespace-nowrap trip-input" data-node-id="350:5980" aria-label="В офис к" readOnly={!editingTrip} tabIndex={editingTrip?0:-1} value={officeTime} onChange={e=>setOfficeTime(e.target.value)}/>
                  </div>
                  <div className="relative shrink-0 size-[24px]" data-node-id="350:5981" data-name="ci:clock">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCiClock} />
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#f2f4f7] content-stretch flex flex-col items-start justify-center px-[16px] py-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="350:5983">
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="350:5984">
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Neue_Haas_Unica:Regular'] gap-[2px] items-start justify-center leading-[1.2] min-w-px not-italic relative" data-node-id="350:5985">
                  <p className="min-w-full relative shrink-0 text-[#79818c] text-[14px] w-[min-content]" data-node-id="350:5986">
                    Проект
                  </p>
                  <input className="relative shrink-0 text-[#333] text-[16px] whitespace-nowrap trip-input" data-node-id="350:5987" aria-label="Проект" readOnly={!editingTrip} tabIndex={editingTrip?0:-1} value={project} onChange={e=>setProject(e.target.value)}/>
                </div>
                <div className="relative shrink-0 size-[24px]" data-node-id="350:5988">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame36} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px relative w-full" data-node-id="350:5992">
              <div className="[word-break:break-word] bg-[#f2f4f7] content-stretch flex flex-[1_0_0] flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-start leading-[1.2] min-h-px not-italic px-[16px] py-[12px] relative rounded-[16px] w-full" data-node-id="350:5993">
                <p className="relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="350:5994">
                  Цель поездки
                </p>
                <textarea className="relative shrink-0 text-[#333] text-[16px] w-full trip-input" data-node-id="350:5995" aria-label="Цель поездки" value={purpose} onChange={e=>setPurpose(e.target.value)} style={{flex:1}}/>
              </div>
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="350:5996" data-name="Chips">
                <button type="button" className="bg-[#f2f4f7] border border-[#9bc1fd] border-solid content-stretch flex items-center justify-center px-[10px] py-[8px] relative rounded-[12px] shrink-0" data-node-id="350:5997" onClick={()=>{setChip('Встреча с командой');setPurpose('Встреча с командой разработки')}} aria-pressed={chip==='Встреча с командой'} style={{border:chip==='Встреча с командой'?'1px solid #9bc1fd':'1px solid transparent'}}>
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="350:5998">{`Встреча с командой `}</p>
                </button>
                <button type="button" className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[10px] py-[8px] relative rounded-[12px] shrink-0" data-node-id="350:5999" onClick={()=>{setChip('Обучение');setPurpose('Обучение')}} aria-pressed={chip==='Обучение'} style={{border:chip==='Обучение'?'1px solid #9bc1fd':'1px solid transparent'}}>
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="350:6000">
                    Обучение
                  </p>
                </button>
                <button type="button" className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[10px] py-[8px] relative rounded-[12px] shrink-0" data-node-id="350:6001" onClick={()=>{setChip('Конференция');setPurpose('Конференция')}} aria-pressed={chip==='Конференция'} style={{border:chip==='Конференция'?'1px solid #9bc1fd':'1px solid transparent'}}>
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="350:6002">
                    Конференция
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
        <button type="button" hidden={mode!=='auto'} className="auto-spin absolute bg-[#d8e7ff] content-stretch flex h-[52px] items-center justify-center left-[784px] p-[10px] rounded-[16px] top-[505px] w-[164px]" data-node-id="350:6003" data-name="Button" onClick={spin} disabled={spinning} aria-label="Подобрать другой вариант командировки">
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="350:6004">
            {spinning ? "Подбираем…" : "Крутить"}
          </p>
        </button>
        <button type="button" className="absolute bg-[#ffdd2d] content-stretch flex h-[52px] items-center justify-center left-[1056px] p-[10px] rounded-[16px] top-[690px] w-[184px]" data-node-id="350:6005" onClick={next} disabled={spinning}>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="350:6006">
            Далее
          </p>
        </button>
        {mode==='auto'&&<button type="button" className="all-variants-link" onClick={()=>setScreen('variants')} disabled={spinning}>Смотреть все варианты</button>}
        {validation&&<p className="manual-validation" role="alert">{validation}</p>}
        <BookingModeSwitch mode={mode} onChange={setMode} disabled={spinning}/>
        <div className="manual-mode-content" hidden={mode!=='manual'}><ManualBooking onOpen={kind=>{setValidation('');setScreen(kind)}} selection={manualSelection} hotels={hotelOptions} city={tripCity} dates={tripDates} onCityChange={setTripCity} onDatesChange={setTripDates} onSelection={(kind,index)=>setManualSelection(s=>({...s,[kind]:index}))} onSkipChange={(kind,checked)=>setManualSelection(s=>({...s,[kind==='flight'?'skipFlight':'skipHotel']:checked}))}/></div>
      </div>
    </div>
      {screen==='list'&&<TripList requiresChanges={unavailable} onEdit={openEdit} onNew={newTrip}/>}
      {screen==='edit'&&<TripDetails trip={trip} editing changed={editChanged} flightUnavailable={unavailable&&editingIndex===0} history={history} onEdit={edit} onSubmit={submitEdit} onHistory={()=>setPopup('history')} onDocument={setPopup}/>}
      {screen==='variants'&&<AllVariants tripTitle={editingTrip?'Редактирование поездки':tripTitle} city={tripCity} dates={tripDates} onClose={()=>setScreen(null)} onChoose={i=>{setHotel([0,2,1,1][i]);setSelectedBundle(i);setScreen(null)}}/>}
      {screen==='flight'&&<FlightSearch tripTitle={editingTrip?'Редактирование поездки':tripTitle} city={tripCity} dates={tripDates} onClose={()=>{setScreen(returnTo);setReturnTo(null)}} onChoose={chooseFlight}/>}
      {screen==='hotel'&&<HotelSearch tripTitle={tripTitle} city={tripCity} dates={tripDates} officeTime={officeTime} onClose={()=>{setScreen(returnTo);setReturnTo(null)}} onChoose={(i,room)=>{if(editingTrip&&(i!==manualSelection.hotel||room!==manualSelection.room))setResubmitted(false);setManualSelection(s=>({...s,hotel:i,room,skipHotel:false}));setScreen(returnTo);setReturnTo(null)}}/>}

      {screen==='review'&&<TripReview trip={trip} onEdit={edit} onSubmit={()=>setPopup('submitted')}/>}
      {screen==='trip'&&<TripDetails trip={trip} history={editingTrip?history:undefined} onEdit={edit} onHistory={()=>setPopup('history')} onDocument={setPopup}/>}
      <NotificationPopover/>
      {popup&&<Modal variant={popup==='limit'?'limit':popup==='submitted'?'submitted':'default'} title={popup==='limit'?'Лимит превышен':popup==='submitted'?'Заявка отправлена':popup==='history'?'История командировки':popup==='flight'?'Авиабилеты':popup==='hotel'?'Подтверждение проживания':'Приказ о командировке'} onClose={closePopup}>
       {popup==='limit'?<form onSubmit={e=>{e.preventDefault();if(!limitReason.trim())return;saveSubmission()}}><p>Стоимость перелета превышает установленный лимит</p><textarea className="limit-reason" aria-label="Укажите причину превышения лимита" placeholder="Укажите причину превышения лимита" value={limitReason} onChange={e=>setLimitReason(e.target.value)} required maxLength={1000}/><button type="submit" className="flow-primary" disabled={!limitReason.trim()}>Продолжить</button></form>:popup==='submitted'?<><p>Статус заявки и документы будут доступны на странице поездки.</p><button className="flow-primary" onClick={closePopup}>Открыть командировку</button></>:popup==='history'?<ol className="flow-history">{(editingTrip?[...history,...(editChanged||resubmitted?[["Командировка согласована","Вчера, 14:33 · Большой Босс"],["Заявка отправлена на согласование","Вчера, 12:08 · Антон А."]]:[]),["Выбраны перелёт и проживание","Вчера, 12:05 · Антон А."],["Создан черновик командировки","Вчера, 12:00 · Антон А."]]:[
        ['Командировка согласована','Вчера, 14:33 · Большой Босс'],
        ['Заявка отправлена на согласование','Вчера, 12:08 · Антон А.'],
        ['Выбраны перелёт и проживание','Вчера, 12:05 · Антон А.'],
        ['Обновлены даты поездки','Вчера, 12:02 · Антон А.'],
        ['Создан черновик командировки','Вчера, 12:00 · Антон А.']
       ]).map(([event,date])=><li key={event}><strong>{event}</strong><time>{date}</time>{event==='Изменен перелет'&&flightChanges.current.has(editingIndex)&&<FlightChangeDetails change={flightChanges.current.get(editingIndex)}/>}</li>)}</ol>:<div className="flow-document"><h3>{trip.title}</h3><dl><dt>Сотрудник</dt><dd>Антон А.</dd><dt>Номер заявки</dt><dd>{trip.id}</dd><dt>Даты</dt><dd>{trip.dates}</dd>{popup==='flight'?<><dt>Туда</dt><dd>{trip.flight.departure} Москва → {trip.flight.arrival} {trip.city}</dd><dt>Обратно</dt><dd>{trip.flight.returnDeparture} {trip.city} → {trip.flight.returnArrival} Москва</dd><dt>Багаж</dt><dd>{trip.flight.baggage}</dd></>:popup==='hotel'?<><dt>Отель</dt><dd>{trip.hotel.name}</dd><dt>Адрес</dt><dd>{trip.hotel.address}</dd><dt>Номер</dt><dd>{trip.room.summary}</dd><dt>Питание</dt><dd>Завтрак включён</dd><dt>Заезд / выезд</dt><dd>С 14:00 / до 12:00</dd></>:<><dt>Город</dt><dd>{trip.city}</dd><dt>Проект</dt><dd>{trip.project}</dd><dt>Цель</dt><dd>{trip.purpose}</dd><dt>Согласовал</dt><dd>Большой Босс</dd></>}</dl><button className="flow-primary" onClick={e=>{const content=e.currentTarget.closest('.flow-document')?.innerText??'';const blob=new Blob(['\ufeff'+content.replace('Скачать','')],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=popup+'-'+trip.id+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}}>Скачать</button></div>}
      </Modal>}

    </div>
    </NotificationContext.Provider>
  );
}
