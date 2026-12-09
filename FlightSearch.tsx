import React,{useState,useEffect,useRef} from "react";
import "./Flow.css";
import DesignScrollbar from "./DesignScrollbar";
const assetPathPrefix = "./assets/flow/4";
const imgCharmTick = `${assetPathPrefix}/e251f.svg`;
const imgEllipse5 = `${assetPathPrefix}/0e08c.png`;
const imgEllipse6 = `${assetPathPrefix}/469da.png`;
const imgEllipse7 = `${assetPathPrefix}/cb91a.png`;
const imgEllipse8 = `${assetPathPrefix}/577bd.png`;
const imgEllipse9 = `${assetPathPrefix}/31fc8.png`;
const imgEllipse10 = `${assetPathPrefix}/a6cfa.png`;
const imgEllipse11 = `${assetPathPrefix}/62274.png`;
const imgCloseButton = `${assetPathPrefix}/e9e5d.svg`;
const imgFrame1948754568 = `${assetPathPrefix}/5385f.svg`;
const imgIcon = `${assetPathPrefix}/c1812.svg`;
const imgIcon1 = `${assetPathPrefix}/aa202.svg`;
const imgFluentArrowSort16Filled = `${assetPathPrefix}/9e370.svg`;
const imgEllipse3 = `${assetPathPrefix}/b420d.svg`;
const imgFrame = `${assetPathPrefix}/c6aef.svg`;
const imgFrame1 = `${assetPathPrefix}/24208.svg`;
const imgFrame2 = `${assetPathPrefix}/89bf2.svg`;
const imgLogo = `${assetPathPrefix}/ec5a4.svg`;
const imgGroup = `${assetPathPrefix}/6f7a0.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/31c55.svg`;
const imgFrame35 = `${assetPathPrefix}/2526a.svg`;
const imgGroup1 = `${assetPathPrefix}/ff1c3.svg`;

type CheckboxProps = {
  className?: string;
  state?: "Default" | "Active";
};

function Checkbox({className,state="Active"}:CheckboxProps){return <input type="checkbox" aria-label="Параметр перелёта" className="flight-filter-checkbox" defaultChecked={state==="Active"}/>;}

export default function FlightSearch({onClose,onChoose,tripTitle,city,dates}) {
  const [limit,setLimit]=useState(false);
  const [reset,setReset]=useState(0);
 const flightList=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=flightList.current!;const update=()=>{el.style.setProperty('--fade-top',el.scrollTop>1?'20px':'0px');el.style.setProperty('--fade-bottom',el.scrollTop+el.clientHeight<el.scrollHeight-1?'24px':'0px')};update();el.addEventListener('scroll',update);const observer=new ResizeObserver(update);observer.observe(el);for(const child of el.children)observer.observe(child);return()=>{el.removeEventListener('scroll',update);observer.disconnect()}},[limit]);
  return (
    <div className="bg-[#fbfcfd] overflow-clip relative rounded-[32px] size-full search-screen flow-frame-4" data-node-id="374:20004" data-name="4">
      <div className="absolute bg-[#f9f9f9] h-[778px] left-[136px] rounded-[28px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-[94px] w-[1276px]" data-node-id="374:20005" />
      <DesignScrollbar target={'[data-name="Flights list"]'} style={{right:44,top:205}} height={631}/>
      <div className="absolute content-stretch flex items-start justify-between left-[172px] top-[130px] w-[1204px]" data-node-id="374:20007">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="374:20008" data-name="Title">
          <p className="font-['Tinkoff_Sans:Medium'] leading-[1.1] relative shrink-0 text-[#333] text-[28px] whitespace-nowrap" data-node-id="374:20009">
            Выберите авиабилеты
          </p>
          <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] whitespace-pre" data-node-id="374:20010">{`Москва – Казань  •  8–11 декабря  •  3 ночи`}</p>
        </div>
        <button type="button" aria-label="Закрыть выбор" onClick={onClose} className="relative shrink-0 size-[40px]" data-node-id="374:20011" data-name="Close button">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCloseButton} />
        </button>
      </div>
      <div className="absolute content-stretch flex gap-[24px] h-[634px] items-start left-[172px] overflow-clip top-[202px] w-[1204px]" data-node-id="374:20015">
        <div className="bg-white content-stretch flex flex-col items-end p-[24px] relative rounded-[16px] shrink-0 w-[290px]" data-node-id="374:20016" key={reset} data-name="Filters">
          <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="374:20017" data-name="Container">
            <div className="[word-break:break-word] content-stretch flex items-start justify-between not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20018" data-name="Title">
              <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[16px]" data-node-id="374:20019">
                Фильтры
              </p>
              <button type="button" className="filter-reset" onClick={()=>{setLimit(false);setReset(v=>v+1)}}>Сбросить</button>
            </div>
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="374:20021" data-name="Parametrs">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="374:20022">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="374:20023">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20024">
                    В рамках лимита
                  </p>
                  <button type="button" className="flight-limit-switch" role="switch" aria-label="В рамках лимита" aria-checked={limit} onClick={()=>setLimit(v=>!v)}><span/></button>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="374:20027">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="374:20028">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20029">
                    Пересадки
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:20030" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="374:20032" />
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[141px]" data-node-id="374:20033">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="374:20034">
                    <Checkbox className="bg-[#ffdd2d] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[4px] shrink-0 size-[20px]" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20036">
                      Прямые рейсы
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="374:20037">
                    <Checkbox className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20039">
                      1 пересадка
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="374:20040">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="374:20041">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20042">
                    Багаж
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:20043" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="374:20045" />
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[141px]" data-node-id="374:20046">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20047">
                    <Checkbox className="bg-[#ffdd2d] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[4px] shrink-0 size-[20px]" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20049">
                      Без багажа
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20050">
                    <Checkbox className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20052">
                      С багажом
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="374:20053">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="374:20054">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20055">
                    Отправление
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:20056" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="374:20058" />
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[141px]" data-node-id="374:20059">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20060">
                    <Checkbox className="bg-[#ffdd2d] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[4px] shrink-0 size-[20px]" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20062">
                      Ранним утром
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20063">
                    <Checkbox className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20065">
                      Утром
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20066">
                    <Checkbox className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20068">
                      Днем
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20069">
                    <Checkbox className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20071">
                      Вечером
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20072">
                    <Checkbox className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20074">
                      Поздним вечером
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="374:20075">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="374:20076">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20077">
                    Авиакомпании
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:20078" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="374:20080" />
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="374:20081">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="374:20082">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20083">
                    Время в полете
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:20084" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="374:20086" />
              </div>
              <div className="h-px relative shrink-0 w-full" data-node-id="374:20087" />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" style={{height:631,overflowY:"visible",scrollbarWidth:"none"}} tabIndex={0} role="region" aria-label="Список перелётов" data-node-id="374:20088">
          <div className="content-stretch flex h-[19px] items-center justify-between relative shrink-0 w-full" data-node-id="374:20089" data-name="Result">
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:20090">
              Найдено {limit?2:4} рейса
            </p>
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:20091">
              <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:20092">
                Сначала рекомендованные
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="374:20093" data-name="fluent:arrow-sort-16-filled">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFluentArrowSort16Filled} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" ref={flightList} tabIndex={0} data-node-id="374:20095" data-name="Flights list">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="374:20096" data-name="Flights in limit">
              <div className="bg-white content-stretch flex gap-[28px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20097">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="374:20098">
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20099">
                    <div className="relative shrink-0 size-[38px]" data-node-id="374:20100">
                      <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse5} width="38" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:20101" data-name="Flight info">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:20102">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20103">
                          07:40
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20104" data-name="Departure">
                          <p className="relative shrink-0 w-full" data-node-id="374:20105">
                            Москва
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="374:20106">
                            8 дек, вт
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:20107">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:20108">
                          В пути: 1 ч 40 м
                        </p>
                        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:20109">
                          <div className="relative shrink-0 size-[10px]" data-node-id="374:20110">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                          <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:20111" />
                          <div className="relative shrink-0 size-[10px]" data-node-id="374:20112">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20113">
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20114">
                            SVO
                          </p>
                          <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:20115">
                            Прямой
                          </p>
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20116">
                            KZN
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:20117">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20118">
                          09:20
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20119" data-name="Arrival">
                          <p className="relative shrink-0 w-full" data-node-id="374:20120">
                            Казань
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="374:20121">
                            8 дек, вт
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20122">
                    <div className="relative shrink-0 size-[40px]" data-node-id="374:20123">
                      <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgEllipse6} width="40" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:20124" data-name="Flight info">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:20125">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20126">
                          17:20
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20127" data-name="Departure">
                          <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:20128">
                            Казань
                          </p>
                          <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:20129">
                            11 дек, пт
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:20130">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:20131">
                          В пути: 1 ч 50 м
                        </p>
                        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:20132">
                          <div className="relative shrink-0 size-[10px]" data-node-id="374:20133">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                          <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:20134" />
                          <div className="relative shrink-0 size-[10px]" data-node-id="374:20135">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20136">
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20137">
                            KZN
                          </p>
                          <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:20138">
                            Прямой
                          </p>
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20139">
                            SVO
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:20140">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20141">
                          19:10
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20142" data-name="Arrival">
                          <p className="relative shrink-0 w-full" data-node-id="374:20143">
                            Москва
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="374:20144">
                            11 дек, пт
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#dceaef] relative self-stretch shrink-0 w-px" data-node-id="374:20145" />
                <div className="content-stretch flex flex-col items-end justify-between relative self-stretch shrink-0 w-[184px]" data-node-id="374:20146" data-name="Price">
                  <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="374:20147">
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:20148">
                      <div className="relative shrink-0 size-[16px]" data-node-id="374:20149" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20151">
                        5 кг
                      </p>
                    </div>
                    <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:20152">
                      <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="374:20153">
                        <div className="relative shrink-0 size-[14.4px]" data-node-id="374:20154" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="374:20156">
                    <button type="button" onClick={()=>onChoose(0)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20157" data-name="Button">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:20158">
                        Выбрать
                      </p>
                    </button>
                  </div>
                </div>
                <div className="absolute content-stretch flex h-[22px] items-center left-[24px] p-[8px] rounded-[100px] top-[-9px]" data-node-id="374:20159" style={{ backgroundImage: "linear-gradient(108.19227814908484deg, rgb(0, 163, 40) 11.089%, rgba(0, 163, 40, 0.63) 97.014%)" }} data-name="Badge">
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="374:20160">
                    Оптимальный
                  </p>
                </div>
              </div>
              <div className="bg-white content-stretch flex gap-[28px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20161">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="374:20162">
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20163">
                    <div className="relative shrink-0 size-[38px]" data-node-id="374:20164">
                      <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse7} width="38" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:20165" data-name="Flight info">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:20166">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20167">
                          08:00
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20168" data-name="Departure">
                          <p className="relative shrink-0 w-full" data-node-id="374:20169">
                            Москва
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="374:20170">
                            8 дек, вт
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:20171">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:20172">
                          В пути: 1 ч 40 м
                        </p>
                        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:20173">
                          <div className="relative shrink-0 size-[10px]" data-node-id="374:20174">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                          <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:20175" />
                          <div className="relative shrink-0 size-[10px]" data-node-id="374:20176">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20177">
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20178">
                            SVO
                          </p>
                          <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:20179">
                            Прямой
                          </p>
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20180">
                            KZN
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:20181">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20182">
                          09:40
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20183" data-name="Arrival">
                          <p className="relative shrink-0 w-full" data-node-id="374:20184">
                            Казань
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="374:20185">
                            8 дек, вт
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20186">
                    <div className="relative shrink-0 size-[38px]" data-node-id="374:20187">
                      <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse8} width="38" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:20188" data-name="Flight info">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:20189">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20190">
                          17:20
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20191" data-name="Departure">
                          <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:20192">
                            Казань
                          </p>
                          <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:20193">
                            11 дек, пт
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:20194">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:20195">
                          В пути: 1 ч 50 м
                        </p>
                        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:20196">
                          <div className="relative shrink-0 size-[10px]" data-node-id="374:20197">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                          <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:20198" />
                          <div className="relative shrink-0 size-[10px]" data-node-id="374:20199">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20200">
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20201">
                            KZN
                          </p>
                          <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:20202">
                            Прямой
                          </p>
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20203">
                            SVO
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:20204">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20205">
                          19:10
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20206" data-name="Arrival">
                          <p className="relative shrink-0 w-full" data-node-id="374:20207">
                            Москва
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="374:20208">
                            11 дек, пт
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#dceaef] relative self-stretch shrink-0 w-px" data-node-id="374:20209" />
                <div className="content-stretch flex flex-col items-end justify-between relative self-stretch shrink-0 w-[184px]" data-node-id="374:20210" data-name="Price">
                  <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="374:20211">
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:20212">
                      <div className="relative shrink-0 size-[16px]" data-node-id="374:20213" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20215">
                        1 место
                      </p>
                    </div>
                    <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:20216">
                      <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="374:20217">
                        <div className="relative shrink-0 size-[14.4px]" data-node-id="374:20218" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="374:20220">
                    <button type="button" onClick={()=>onChoose(1)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20221" data-name="Button">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:20222">
                        Выбрать
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {!limit&&(<div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="374:20223" data-name="Warning">
              <div className="relative shrink-0 size-[20px]" data-node-id="374:20224" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
              </div>
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20228">
                Следующие варианты превышают лимит
              </p>
            </div>)}
            {!limit&&(<div className="bg-white content-stretch flex gap-[28px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20229" data-name="Flight over limit">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="374:20230">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20231">
                  <div className="relative shrink-0 size-[38px]" data-node-id="374:20232">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse9} width="38" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:20233" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:20234">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20235">
                        06:55
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20236" data-name="Departure">
                        <p className="relative shrink-0 w-full" data-node-id="374:20237">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:20238">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:20239">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:20240">
                        В пути: 1 ч 40 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:20241">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:20242">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:20243" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:20244">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20245">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20246">
                          SVO
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:20247">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20248">
                          KZN
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:20249">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20250">
                        08:35
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20251" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:20252">
                          Казань
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:20253">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20254">
                  <div className="relative shrink-0 size-[38px]" data-node-id="374:20255">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse8} width="38" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:20256" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:20257">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20258">
                        17:20
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20259" data-name="Departure">
                        <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:20260">
                          Казань
                        </p>
                        <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:20261">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:20262">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:20263">
                        В пути: 1 ч 50 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:20264">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:20265">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:20266" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:20267">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20268">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20269">
                          KZN
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:20270">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20271">
                          SVO
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:20272">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20273">
                        19:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20274" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:20275">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:20276">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#dceaef] relative self-stretch shrink-0 w-px" data-node-id="374:20277" />
              <div className="content-stretch flex flex-col items-end justify-between relative self-stretch shrink-0 w-[184px]" data-node-id="374:20278" data-name="Price">
                <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="374:20279">
                  <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:20280">
                    <div className="relative shrink-0 size-[16px]" data-node-id="374:20281" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20283">
                      10 кг
                    </p>
                  </div>
                  <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:20284">
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="374:20285">
                      <div className="relative shrink-0 size-[14.4px]" data-node-id="374:20286" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="374:20288">
                  <button type="button" onClick={()=>onChoose(2)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20289" data-name="Button">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:20290">
                      Выбрать
                    </p>
                  </button>
                </div>
              </div>
            </div>)}
            {!limit&&(<div className="bg-white content-stretch flex gap-[28px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20291" data-name="Flight over limit">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="374:20292">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20293">
                  <div className="relative shrink-0 size-[40px]" data-node-id="374:20294">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src="./assets/flow/4/0e08c.png" width="40" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:20295" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:20296">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20297">
                        07:30
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20298" data-name="Departure">
                        <p className="relative shrink-0 w-full" data-node-id="374:20299">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:20300">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:20301">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:20302">
                        В пути: 1 ч 40 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:20303">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:20304">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:20305" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:20306">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20307">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20308">
                          SVO
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:20309">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20310">
                          KZN
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:20311">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20312">
                        09:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20313" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:20314">
                          Казань
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:20315">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20316">
                  <div className="relative shrink-0 size-[40px]" data-node-id="374:20317">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgEllipse11} width="40" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:20318" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:20319">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20320">
                        17:20
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20321" data-name="Departure">
                        <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:20322">
                          Казань
                        </p>
                        <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:20323">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:20324">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:20325">
                        В пути: 1 ч 50 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:20326">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:20327">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:20328" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:20329">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:20330">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20331">
                          KZN
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:20332">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:20333">
                          SVO
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:20334">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:20335">
                        19:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:20336" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:20337">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:20338">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#dceaef] relative self-stretch shrink-0 w-px" data-node-id="374:20339" />
              <div className="content-stretch flex flex-col items-end justify-between relative self-stretch shrink-0 w-[184px]" data-node-id="374:20340" data-name="Price">
                <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="374:20341">
                  <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:20342">
                    <div className="relative shrink-0 size-[16px]" data-node-id="374:20343" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:20345">
                      10 кг
                    </p>
                  </div>
                  <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:20346">
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="374:20347">
                      <div className="relative shrink-0 size-[14.4px]" data-node-id="374:20348" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="374:20350">
                  <button type="button" onClick={()=>onChoose(3)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20351" data-name="Button">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:20352">
                      Выбрать
                    </p>
                  </button>
                </div>
              </div>
            </div>)}
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.12)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="374:20353" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:20354" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="374:20355" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20358" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="374:20359" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:20360" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:20361" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20365" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="374:20366">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="374:20367">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20372" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="374:20373" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20377" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="374:20378" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="374:20381" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20382" data-name="Bread crumbs">
          <button type="button" data-nav-trips="true" className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:20383">Мои командировки</button>
          <div className="relative shrink-0 size-[16px]" data-node-id="374:20384">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:20388">
            {tripTitle}
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:20389" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="374:20390">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="374:20391">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="374:20392">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:20393" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:20394" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.717px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="374:20395" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
