import React,{useState,useEffect,useRef} from "react";
import DesignScrollbar from "./DesignScrollbar";
import Modal from "./Modal";
import "./Flow.css";
const assetPathPrefix = "./assets/flow/10";
const imgPicture = `${assetPathPrefix}/b04ed.png`;
const imgPicture1 = `${assetPathPrefix}/39835.png`;
const imgLogo = `${assetPathPrefix}/ec5a4.svg`;
const imgGroup = `${assetPathPrefix}/6f7a0.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/31c55.svg`;
const imgFrame = `${assetPathPrefix}/df170.svg`;
const imgGroup1 = `${assetPathPrefix}/80c7a.svg`;

export default function TripList({onEdit,onNew}) {
  const [drafts,setDrafts]=useState(false),[contact,setContact]=useState(false);
  const list=useRef<HTMLDivElement>(null);
  useEffect(()=>{const el=list.current!;const update=()=>{el.style.setProperty('--fade-top',el.scrollTop>1?'24px':'0px');el.style.setProperty('--fade-bottom',el.scrollTop+el.clientHeight<el.scrollHeight-1?'24px':'0px')};update();el.addEventListener('scroll',update);const observer=new ResizeObserver(update);observer.observe(el);for(const child of el.children)observer.observe(child);return()=>{el.removeEventListener('scroll',update);observer.disconnect()}},[drafts]);
  return (
    <div className="bg-[#f9fafa] overflow-clip relative rounded-[32px] size-full search-screen flow-frame-10" data-node-id="377:24510" data-name="10">
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="377:24511" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="377:24512" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="377:24513" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="377:24516" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="377:24517" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="377:24518" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="377:24519" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="377:24523" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="377:24524">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="377:24525">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="377:24530" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="377:24531" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="377:24535" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="377:24536" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[94px] w-[1276px]" data-node-id="377:24547">
        <div className="bg-white content-stretch flex gap-[4px] items-center px-[6px] py-[4px] relative rounded-[16px] shrink-0" data-node-id="377:24548">
          <button type="button" aria-pressed={!drafts} onClick={()=>setDrafts(false)} className="bg-[#428bf9] content-stretch flex items-center justify-center px-[12px] py-[8px] relative rounded-[12px] shrink-0" data-node-id="377:24549">
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap" data-node-id="377:24550">
              Командировки
            </p>
          </button>
          <button type="button" aria-pressed={drafts} onClick={()=>setDrafts(true)} className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative rounded-[12px] shrink-0" data-node-id="377:24551">
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic opacity-95 relative shrink-0 text-[#79818c] text-[16px] whitespace-nowrap" data-node-id="377:24552">
              Черновики
            </p>
          </button>
        </div>
        <button type="button" onClick={onNew} className="bg-[#ffdd2d] content-stretch flex gap-[8px] h-[48px] items-center justify-center px-[16px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="377:24553">
          <div className="relative shrink-0 size-[20px]" data-node-id="377:24554" data-name="Frame">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="377:24556">
            Новая командировка
          </p>
        </button>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] h-[730px] items-start left-[108px] overflow-clip pt-[28px] px-[28px] top-[142px] w-[1332px]" style={{overflowY:"auto",scrollbarWidth:"none"}} tabIndex={0} ref={list} aria-label="Список командировок" data-node-id="377:24557">{drafts&&<div className="empty-drafts"><h2>Черновики</h2><p>У вас пока нет черновиков командировок</p><button className="flow-primary" onClick={onNew}>Новая командировка</button></div>}
        {!drafts&&(<div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="377:24558" data-name="Trip">
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[20px] items-start p-[36px] relative rounded-[28px] shrink-0 w-[865px]" data-node-id="377:24559">
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="377:24560">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[376px]" data-node-id="377:24561">
                <p className="font-['Tinkoff_Sans:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[24px] w-full" data-node-id="377:24562">
                  Командировка в Казань
                </p>
                <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="377:24563">
                  Создана 25 ноября в 12:08
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="377:24564">
                <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] uppercase whitespace-nowrap" data-node-id="377:24565">
                  ID 8926d79d
                </p>
                <div className="bg-[#def4e3] content-stretch flex items-center justify-center px-[10px] py-[6px] relative rounded-[100px] shrink-0" data-node-id="377:24566">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#0c8d26] text-[14px] whitespace-nowrap" data-node-id="377:24567">
                    Согласована
                  </p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Neue_Haas_Unica:Regular'] items-end justify-between leading-[1.2] not-italic relative shrink-0 text-[16px] w-full" data-node-id="377:24568">
              <div className="content-stretch flex flex-col gap-[12px] h-[112px] items-start relative shrink-0 w-[399px]" data-node-id="377:24569">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24570">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24571">
                    Город
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24572">
                    Казань
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24573">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24574">
                    Проект
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24575">
                    Развитие корпоративного портала
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24576">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24577">
                    Цель поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24578">
                    Встреча с командой разработки
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24579">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24580">
                    Даты поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24581">
                    8 дек 2026 – 11 дек 2026
                  </p>
                </div>
              </div>
              <button type="button" onClick={()=>onEdit(0)} className="relative shrink-0 text-[#428bf9] text-right whitespace-nowrap" data-node-id="377:24582">
                Редактировать
              </button>
            </div>
          </div>
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[252px] items-start justify-between p-[36px] relative rounded-[24px] shrink-0 w-[395px]" data-node-id="377:24583">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="377:24584">
              <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.1] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.24px] whitespace-nowrap" data-node-id="377:24585">
                Согласовал
              </p>
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="377:24586" data-name="Lead info">
                <div className="relative rounded-[12px] shrink-0 size-[64px]" data-node-id="377:24587" data-name="Picture">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute left-[-6.1%] max-w-none size-[115.62%] top-[-9.52%]" src={imgPicture} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[16px] w-[175px]" data-node-id="377:24588" data-name="Name">
                  <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] w-full" data-node-id="377:24589">
                    Большой Босс
                  </p>
                  <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] w-full" data-node-id="377:24590">
                    Руководитель команды
                  </p>
                </div>
              </div>
            </div>
            <button type="button" onClick={()=>setContact(true)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="377:24591" data-name="Button">
              <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="377:24592">
                Написать
              </p>
            </button>
          </div>
        </div>)}
        {!drafts&&(<div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="377:24593" data-name="Trip">
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[20px] items-start p-[36px] relative rounded-[28px] shrink-0 w-[865px]" data-node-id="377:24594">
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="377:24595">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-node-id="377:24596">
                <p className="font-['Tinkoff_Sans:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[24px] w-full" data-node-id="377:24597">
                  Встреча с партнерами
                </p>
                <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="377:24598">
                  Создана 23 ноября в 11:45
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="377:24599">
                <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] uppercase whitespace-nowrap" data-node-id="377:24600">
                  ID 8746d79C
                </p>
                <div className="bg-[#def4e3] content-stretch flex items-center justify-center px-[10px] py-[6px] relative rounded-[100px] shrink-0" data-node-id="377:24601">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#0c8d26] text-[14px] whitespace-nowrap" data-node-id="377:24602">
                    Согласована
                  </p>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Neue_Haas_Unica:Regular'] items-end justify-between leading-[1.2] not-italic relative shrink-0 text-[16px] w-full" data-node-id="377:24603">
              <div className="content-stretch flex flex-col gap-[12px] h-[112px] items-start relative shrink-0 w-[399px]" data-node-id="377:24604">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24605">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24606">
                    Город
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24607">
                    Екатеринбург
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24608">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24609">
                    Проект
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24610">
                    Партнерская программа
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24611">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24612">
                    Цель поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24613">
                    Обсуждение условий сотрудничества
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24614">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24615">
                    Даты поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24616">
                    2 дек 2026 – 4 дек 2026
                  </p>
                </div>
              </div>
              <button type="button" onClick={()=>onEdit(1)} className="relative shrink-0 text-[#428bf9] text-right whitespace-nowrap" data-node-id="377:24617">
                Редактировать
              </button>
            </div>
          </div>
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[252px] items-start justify-between p-[36px] relative rounded-[24px] shrink-0 w-[395px]" data-node-id="377:24618">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="377:24619">
              <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.1] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.24px] whitespace-nowrap" data-node-id="377:24620">
                Согласовал
              </p>
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="377:24621" data-name="Lead info">
                <div className="relative rounded-[12px] shrink-0 size-[64px]" data-node-id="377:24622" data-name="Picture">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute left-[-6.1%] max-w-none size-[115.62%] top-[-9.52%]" src={imgPicture} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[16px] w-[175px]" data-node-id="377:24623" data-name="Name">
                  <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] w-full" data-node-id="377:24624">
                    Большой Босс
                  </p>
                  <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] w-full" data-node-id="377:24625">
                    Руководитель команды
                  </p>
                </div>
              </div>
            </div>
            <button type="button" onClick={()=>setContact(true)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="377:24626" data-name="Button">
              <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="377:24627">
                Написать
              </p>
            </button>
          </div>
        </div>)}
        {!drafts&&(<div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="377:24628" data-name="Trip">
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[20px] items-start p-[36px] relative rounded-[28px] shrink-0 w-[865px]" data-node-id="377:24629">
            <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="377:24630">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-node-id="377:24631">
                <p className="font-['Tinkoff_Sans:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[24px] w-full" data-node-id="377:24632">
                  Встреча с партнерами
                </p>
                <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="377:24633">
                  Создана 4 октября в 13:15
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="377:24634">
                <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] uppercase whitespace-nowrap" data-node-id="377:24635">
                  ID 8746d79C
                </p>
                <div className="bg-[#dde7ef] content-stretch flex items-center justify-center px-[10px] py-[6px] relative rounded-[100px] shrink-0" data-node-id="377:24636">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#628aaa] text-[14px] whitespace-nowrap" data-node-id="377:24637">
                    Завершена
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="377:24638">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[12px] h-[112px] items-start leading-[1.2] not-italic relative shrink-0 text-[16px] w-[399px]" data-node-id="377:24639">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24640">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24641">
                    Город
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24642">
                    Самара
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24643">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24644">
                    Проект
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24645">
                    Партнерская программа
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24646">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24647">
                    Цель поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24648">
                    Обсуждение условий сотрудничества
                  </p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="377:24649">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="377:24650">
                    Даты поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="377:24651">
                    28 окт 2026 – 30 окт 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[252px] items-start justify-between p-[36px] relative rounded-[24px] shrink-0 w-[395px]" data-node-id="377:24652">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="377:24653">
              <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.1] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.24px] whitespace-nowrap" data-node-id="377:24654">
                Согласовала
              </p>
              <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="377:24655" data-name="Lead info">
                <div className="relative rounded-[12px] shrink-0 size-[64px]" data-node-id="377:24656" data-name="Picture">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <div className="absolute inset-0 overflow-hidden rounded-[12px]">
                      <img alt="" className="absolute left-[-6.1%] max-w-none size-[115.62%] top-[-9.52%]" src={imgPicture} />
                    </div>
                    <div className="absolute inset-0 overflow-hidden rounded-[12px]">
                      <img alt="" className="absolute left-[-4.5%] max-w-none size-[109%] top-[-1.4%]" src={imgPicture1} />
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[16px] w-[175px]" data-node-id="377:24657" data-name="Name">
                  <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] w-full" data-node-id="377:24658">
                    Леди Бюджет
                  </p>
                  <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] w-full" data-node-id="377:24659">
                    Финансовый руководитель
                  </p>
                </div>
              </div>
            </div>
            <button type="button" onClick={()=>setContact(true)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="377:24660" data-name="Button">
              <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="377:24661">
                Написать
              </p>
            </button>
          </div>
        </div>)}

      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="377:24663">
        <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[28px] whitespace-nowrap" data-node-id="377:24664">
          Мои командировки
        </p>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="377:24665" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="377:24666">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="377:24667">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="377:24668">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="377:24669" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="377:24670" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.717px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="377:24671" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
    <DesignScrollbar target={'[data-node-id="377:24557"]'} style={{right:16,top:170}} height={702}/>{contact&&<Modal title="Руководитель команды" onClose={()=>setContact(false)}><p>Большой Босс согласует командировку и изменения поездки.</p><button className="flow-primary" onClick={()=>setContact(false)}>Понятно</button></Modal>}
    </div>
  );
}
