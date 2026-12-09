import Modal from "./Modal";
import React,{useState} from "react";
import "./Flow.css";
import DesignScrollbar from "./DesignScrollbar";
const assetPathPrefix = "./assets/flow/6";
const imgRectangle76 = `${assetPathPrefix}/fafa4.png`;
const imgRectangle77 = `${assetPathPrefix}/73b17.png`;
const imgRectangle78 = `${assetPathPrefix}/925f6.png`;
const imgRectangle79 = `${assetPathPrefix}/c2329.png`;
const imgChatGpt920261500181 = `${assetPathPrefix}/7359d.png`;
const imgRectangle83 = `${assetPathPrefix}/1bd08.png`;
const imgLogo = `${assetPathPrefix}/ec5a4.svg`;
const imgGroup = `${assetPathPrefix}/6f7a0.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/31c55.svg`;
const imgFrame35 = `${assetPathPrefix}/2526a.svg`;
const imgGroup1 = `${assetPathPrefix}/ff1c3.svg`;
const imgFrame9 = `${assetPathPrefix}/6c595.svg`;
const imgFrame = `${assetPathPrefix}/42cff.svg`;
const imgVector19 = `${assetPathPrefix}/6f425.svg`;
const imgVector20 = `${assetPathPrefix}/5a3d5.svg`;
const imgHeroiconsSolidOfficeBuilding = `${assetPathPrefix}/7ce4c.svg`;
const imgEllipse27 = `${assetPathPrefix}/53fbb.svg`;
const imgEllipse12 = `${assetPathPrefix}/7097b.svg`;
const imgEllipse13 = `${assetPathPrefix}/11740.svg`;
const imgFrame1 = `${assetPathPrefix}/5ac2e.svg`;
const imgEllipse28 = `${assetPathPrefix}/d731f.svg`;
const imgFrame2 = `${assetPathPrefix}/91583.svg`;
const imgFrame3 = `${assetPathPrefix}/ef82f.svg`;
const imgFrame4 = `${assetPathPrefix}/969e8.svg`;
const imgFrame5 = `${assetPathPrefix}/aa075.svg`;
const imgFrame6 = `${assetPathPrefix}/be557.svg`;
const imgFrame7 = `${assetPathPrefix}/903a2.svg`;

export default function HotelDetail({hotel,dates,onBack,onChoose,officeTime}) {
  const [room,setRoom]=useState(null);
  return (
    <div className="bg-[#fbfcfd] overflow-clip relative rounded-[32px] size-full search-screen flow-frame-6" data-node-id="374:21330" data-name="6">
      <div className="absolute bg-[#f9f9f9] h-[778px] left-[136px] rounded-[28px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-[94px] w-[1276px]" data-node-id="374:21331" />
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.12)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="374:21332" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:21333" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="374:21334" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21337" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="374:21338" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:21339" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:21340" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21344" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="374:21345">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="374:21346">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21351" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="374:21352" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21356" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="374:21357" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="374:21360" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:21361" data-name="Bread crumbs">
          <button type="button" data-nav-trips="true" className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21362">Мои командировки</button>
          <div className="relative shrink-0 size-[16px]" data-node-id="374:21363">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21367">
            Новая командировка
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:21368" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="374:21369">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="374:21370">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="374:21371">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:21372" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:21373" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.717px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="374:21374" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute content-stretch flex gap-[12px] items-start left-[172px] top-[130px]" data-node-id="374:21379">
        <button type="button" aria-label="К выбору отелей" onClick={onBack} className="relative shrink-0 size-[20px]" data-node-id="374:21380">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame9} />
        </button>
        <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[289px]" data-node-id="374:21384">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="374:21385">
            <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-none not-italic relative shrink-0 text-[#333] text-[28px] whitespace-nowrap" data-node-id="374:21386">{hotel.name}</p>
            <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:21387">
              <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="374:21388">
                4
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="374:21389" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="374:21391">{hotel.address}</p>
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[8px] items-center left-[1204px] not-italic top-[130px]" data-node-id="374:21392">
        <p className="font-['Tinkoff_Sans:Medium'] leading-none relative shrink-0 text-[#00a328] text-[44px] tracking-[-1.32px] whitespace-nowrap" data-node-id="374:21393">{hotel.rating}</p>
        <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[108px]" data-node-id="374:21394">
          <p className="font-['Tinkoff_Sans:Medium'] leading-none relative shrink-0 text-[#333] text-[16px] tracking-[-0.48px] w-full" data-node-id="374:21395">
            Превосходно
          </p>
          <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#428bf9] text-[14px] w-full" data-node-id="374:21396">
            2 024 отзывов
          </p>
        </div>
      </div>
      <div className="absolute contents left-[172px] top-[201px]" data-node-id="374:21397">
        <div className="absolute contents left-[172px] top-[201px]" data-node-id="374:21398">
          <div className="absolute h-[252px] left-[172px] rounded-bl-[24px] rounded-br-[8px] rounded-tl-[24px] rounded-tr-[8px] top-[201px] w-[448px]" data-node-id="374:21399">
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-bl-[24px] rounded-br-[8px] rounded-tl-[24px] rounded-tr-[8px]">
              <div className="absolute bg-[#d9d9d9] inset-0 rounded-bl-[24px] rounded-br-[8px] rounded-tl-[24px] rounded-tr-[8px]" />
              <img alt="" className="absolute max-w-none object-cover rounded-bl-[24px] rounded-br-[8px] rounded-tl-[24px] rounded-tr-[8px] size-full" src={hotel.image} />
            </div>
          </div>
          <div className="absolute h-[120px] left-[632px] rounded-bl-[8px] rounded-br-[8px] rounded-tl-[8px] rounded-tr-[24px] top-[201px] w-[252px]" data-node-id="374:21400">
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-bl-[8px] rounded-br-[8px] rounded-tl-[8px] rounded-tr-[24px]">
              <div className="absolute bg-[#d9d9d9] inset-0 rounded-bl-[8px] rounded-br-[8px] rounded-tl-[8px] rounded-tr-[24px]" />
              <img alt="" className="absolute max-w-none object-cover rounded-bl-[8px] rounded-br-[8px] rounded-tl-[8px] rounded-tr-[24px] size-full" src={imgRectangle76} />
              <img alt="" className="absolute max-w-none object-cover rounded-bl-[8px] rounded-br-[8px] rounded-tl-[8px] rounded-tr-[24px] size-full" src={imgRectangle77} />
            </div>
          </div>
          <div className="absolute contents left-[632px] top-[333px]" data-node-id="374:21401">
            <div className="absolute h-[120px] left-[632px] rounded-bl-[8px] rounded-br-[24px] rounded-tl-[8px] rounded-tr-[8px] top-[333px] w-[252px]" data-node-id="374:21402">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[8px] rounded-br-[24px] rounded-tl-[8px] rounded-tr-[8px] size-full" src={imgRectangle78} />
            </div>
            <div className="absolute bg-black h-[120px] left-[632px] opacity-50 rounded-bl-[8px] rounded-br-[24px] rounded-tl-[8px] rounded-tr-[8px] top-[333px] w-[252px]" data-node-id="374:21403" />
            <p className="[word-break:break-word] absolute font-['Neue_Haas_Unica:Medium'] leading-[normal] left-[740px] not-italic text-[20px] text-white top-[383px] whitespace-nowrap" data-node-id="374:21404">
              +38
            </p>
          </div>
        </div>
        <div className="absolute contents left-[904px] top-[201px]" data-node-id="374:21405" data-name="Map">
          <div className="absolute h-[200px] left-[904px] rounded-[24px] top-[201px] w-[472px]" data-node-id="374:21406">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[24px]">
              <img alt="" className="absolute h-[230.43%] left-[-92.66%] max-w-none top-[-57.14%] w-[289.67%]" src={imgRectangle79} />
            </div>
          </div>
          <div className="absolute contents left-[1126px] top-[256px]" data-node-id="374:21407">
            <div className="absolute h-[42.449px] left-[1164px] top-[300px] w-[115px]" data-node-id="374:21408">
              <div className="absolute inset-[-9.43%_-3.48%_-9.42%_-3.48%]">
                <img alt="" className="block max-w-none size-full" src={imgVector19} />
              </div>
            </div>
            <div className="absolute h-[40.949px] left-[1166.5px] top-[301.5px] w-[112.5px]" data-node-id="374:21409">
              <div className="absolute inset-[-4.89%_-1.78%_-4.88%_-1.78%]">
                <img alt="" className="block max-w-none size-full" src={imgVector20} />
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[4px] h-[49.219px] items-center left-[1126px] top-[256px] w-[74px]" data-node-id="374:21410">
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="374:21411">
                <div className="bg-[#ffdd2d] content-stretch drop-shadow-[2px_4px_4px_rgba(0,0,0,0.13)] flex gap-[4px] items-center px-[8px] py-[4px] relative rounded-[100px] shrink-0 w-full" data-node-id="374:21412">
                  <div className="relative shrink-0 size-[20px]" data-node-id="374:21413" data-name="heroicons-solid:office-building">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHeroiconsSolidOfficeBuilding} />
                  </div>
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] tracking-[-0.24px] whitespace-nowrap" data-node-id="374:21415">
                    Офис
                  </p>
                </div>
              </div>
              <div className="relative shrink-0 size-[10px]" data-node-id="374:21416">
                <div className="absolute inset-[-30%_-50%_-70%_-50%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse27} />
                </div>
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[5px] h-[55.078px] items-center left-[1270px] top-[296.92px] w-[32px]" data-node-id="374:21417">
              <div className="h-[32px] relative shrink-0 w-full" data-node-id="374:21418">
                <div className="absolute left-[-0.84px] size-[33.684px] top-[-0.84px]" data-node-id="374:21419">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse12} />
                </div>
                <div className="absolute left-[2.53px] size-[26.947px] top-[2.53px]" data-node-id="374:21420">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse13} />
                </div>
                <div className="absolute left-[7.58px] size-[16.842px] top-[7.58px]" data-node-id="374:21421" data-name="Frame">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                </div>
              </div>
              <div className="relative shrink-0 size-[10px]" data-node-id="374:21425">
                <div className="absolute inset-[-30%_-50%_-70%_-50%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse28} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bg-white content-stretch flex gap-[28px] items-start left-[172px] px-[18px] py-[16px] rounded-[16px] top-[473px] w-[712px]" data-node-id="374:21426">
          <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="374:21427">
            <div className="relative shrink-0 size-[20px]" data-node-id="374:21428" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
            </div>
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21437">
              Хранение багажа
            </p>
          </div>
          <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="374:21438">
            <div className="relative shrink-0 size-[20px]" data-node-id="374:21439" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
            </div>
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21443">
              Трансфер
            </p>
          </div>
          <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="374:21444">
            <div className="relative shrink-0 size-[20px]" data-node-id="374:21445" data-name="Frame">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
            </div>
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21451">
              Тренажерный зал
            </p>
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:21452">{`Все удобства `}</p>
        </div>
        <div className="absolute bg-[#eff5fd] h-[104px] left-[904px] overflow-clip rounded-[20px] top-[421px] w-[472px]" data-node-id="374:21453" data-name="Check-in ino">
          <div className="absolute flex items-center justify-center left-[342.65px] size-[167.36px] top-[2.01px]" data-node-id="374:21454">
            <div className="flex-none rotate-[3.94deg]">
              <div className="relative size-[156.942px]" data-name="Изображение ChatGPT 9 дек. 2026 г., 15_00_18 1">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGpt920261500181} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] absolute content-stretch flex flex-col h-[60px] items-start justify-between left-[24px] not-italic top-[24px] w-[280px]" data-node-id="374:21455">
            <div className="content-stretch flex font-['Neue_Haas_Unica:Medium'] gap-[6px] items-center leading-[normal] relative shrink-0 text-[#333] text-[18px] w-full whitespace-nowrap" data-node-id="374:21456">
              <p className="relative shrink-0" data-node-id="374:21457">{`В офис к ${officeTime}`}</p>
              <p className="relative shrink-0" data-node-id="374:21458">
                •
              </p>
              <p className="relative shrink-0" data-node-id="374:21459">
                Заселение с 14:00
              </p>
            </div>
            <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="374:21460">
              Багаж можно оставить на ресепшене до заселения
            </p>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex gap-[12px] items-center left-[172px] not-italic top-[553px] whitespace-nowrap" data-node-id="374:21461">
        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[24px]" data-node-id="374:21462">
          Выберите номер
        </p>
        <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px]" data-node-id="374:21463">{`${dates} • 3 ночи`}</p>
      </div>
      <div className="absolute bg-white content-stretch flex items-center left-[172px] rounded-[20px] top-[593px]" onClick={()=>setRoom(0)} role="button" tabIndex={0} onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setRoom(0)}}} data-node-id="374:21464">
        <div className="h-[243px] relative rounded-[20px] shrink-0 w-[247px]" data-node-id="374:21465">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[20px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[20px]" />
            <div className="absolute inset-0 overflow-hidden rounded-[20px]">
              <img alt="" className="absolute h-full left-[-4.23%] max-w-none top-0 w-[150.06%]" src={imgRectangle78} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col h-[243px] items-start justify-between p-[24px] relative shrink-0 w-[345px]" data-node-id="374:21466">
          <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[187px]" data-node-id="374:21467">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[163px]" data-node-id="374:21468">
              <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] w-full" data-node-id="374:21469">
                Стандарт
              </p>
              <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="374:21470">
                С двуспальной кроватью
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="374:21471">
              <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-full" data-node-id="374:21472">
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:21473">
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:21474" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                  </div>
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[0] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21476">
                    <span className="font-['Neue_Haas_Unica:Regular'] leading-[1.2]">22 м</span>
                    <span className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] text-[10.32px]">2</span>
                  </p>
                </div>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:21477">
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:21478" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame6} />
                  </div>
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21482">
                    1 кровать
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:21483">
                <div className="relative shrink-0 size-[24px]" data-node-id="374:21484" data-name="Frame">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
                </div>
                <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21488">
                  Завтрак включен
                </p>
              </div>
            </div>
          </div>
          <button type="button" onClick={e=>{e.stopPropagation();onChoose(0)}} aria-label="Выбрать стандарт с двуспальной кроватью" className="bg-[#ffdd2d] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21489" data-name="Button">
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21490">
              Выбрать
            </p>
          </button>
        </div>
      </div>
      <div className="absolute bg-white content-stretch flex items-center left-[784px] rounded-[20px] top-[593px]" onClick={()=>setRoom(1)} role="button" tabIndex={0} onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setRoom(1)}}} data-node-id="374:21491">
        <div className="h-[243px] relative rounded-[20px] shrink-0 w-[247px]" data-node-id="374:21492">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[20px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[20px]" />
            <div className="absolute inset-0 overflow-hidden rounded-[20px]">
              <img alt="" className="absolute h-full left-[-4.23%] max-w-none top-0 w-[150.06%]" src={imgRectangle78} />
            </div>
            <img alt="" className="absolute max-w-none object-cover rounded-[20px] size-full" src={imgRectangle83} />
          </div>
        </div>
        <div className="content-stretch flex flex-col h-[243px] items-start justify-between p-[24px] relative shrink-0 w-[345px]" data-node-id="374:21493">
          <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="374:21494">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="374:21495">
              <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] min-w-full relative shrink-0 text-[#333] text-[20px] w-[min-content]" data-node-id="374:21496">
                Стандарт
              </p>
              <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="374:21497">
                С двумя односпальными кроватями
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="374:21498">
              <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-full" data-node-id="374:21499">
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:21500">
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:21501" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                  </div>
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[0] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21503">
                    <span className="font-['Neue_Haas_Unica:Regular'] leading-[1.2]">24 м</span>
                    <span className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] text-[10.32px]">2</span>
                  </p>
                </div>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:21504">
                  <div className="relative shrink-0 size-[24px]" data-node-id="374:21505" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame6} />
                  </div>
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21509">
                    2 кровати
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:21510">
                <div className="relative shrink-0 size-[24px]" data-node-id="374:21511" data-name="Frame">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame7} />
                </div>
                <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21515">
                  Завтрак включен
                </p>
              </div>
            </div>
          </div>
          <button type="button" onClick={e=>{e.stopPropagation();onChoose(1)}} aria-label="Выбрать стандарт с двумя односпальными кроватями" className="bg-[#ffdd2d] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21516" data-name="Button">
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21517">
              Выбрать
            </p>
          </button>
        </div>
      </div>
      {room!==null&&<Modal title={room===0?'Стандарт с двуспальной кроватью':'Стандарт с двумя односпальными кроватями'} onClose={()=>setRoom(null)}><img className="room-preview" src={room===0?imgRectangle78:imgRectangle83} alt="Номер"/><p>{room===0?'22 м² · 1 двуспальная кровать':'24 м² · 2 односпальные кровати'}</p><p>Завтрак включён · Wi-Fi · Собственная ванная комната</p><button className="flow-primary" onClick={()=>onChoose(room)}>Выбрать номер</button></Modal>}
    </div>
  );
}
