import LongScreen from "./LongScreen";
import React,{useState} from "react";
import "./Flow.css";
import DesignScrollbar from "./DesignScrollbar";
const assetPathPrefix = "./assets/flow/8";
const imgEllipse5 = `${assetPathPrefix}/e5c46.png`;
const imgEllipse6 = `${assetPathPrefix}/62274.png`;
const imgRectangle45 = `${assetPathPrefix}/1b6d9.png`;
const imgRectangle46 = `${assetPathPrefix}/2362f.png`;
const imgPicture = `${assetPathPrefix}/b04ed.png`;
const imgMirroredCharcoalWalletWithCards1 = `${assetPathPrefix}/07710.png`;
const imgLogo = `${assetPathPrefix}/ec5a4.svg`;
const imgGroup = `${assetPathPrefix}/577a6.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/31c55.svg`;
const imgFrame35 = `${assetPathPrefix}/22dfc.svg`;
const imgGroup1 = `${assetPathPrefix}/e38d5.svg`;
const imgEllipse3 = `${assetPathPrefix}/b420d.svg`;
const imgFrame = `${assetPathPrefix}/42cff.svg`;
const imgFrame1 = `${assetPathPrefix}/c54cd.svg`;
const imgFrame2 = `${assetPathPrefix}/86fcb.svg`;
const imgFrame3 = `${assetPathPrefix}/fdb89.svg`;
const imgEllipse15 = `${assetPathPrefix}/08b53.svg`;

export default function TripReview({trip,onEdit,onSubmit,onHistory,onDocument}) {
  return (<LongScreen review>
    <div className="bg-[#f9fafa] overflow-clip relative rounded-[32px] w-full h-[1061px] flow-frame-8" data-node-id="374:21519" data-name="8">
      <div className="absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-[28px] w-[80px]" data-node-id="374:21520" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:21521" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="374:21522" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21525" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="374:21526" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:21527" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:21528" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21532" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="374:21533">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="374:21534">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21539" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="374:21540" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21544" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="374:21545" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="374:21556" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:21557" data-name="Bread crumbs">
          <button type="button" data-nav-trips="true" className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21558">Мои командировки</button>
          <div className="relative shrink-0 size-[16px]" data-node-id="374:21559">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21563">
            Новая командировка
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:21564" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="374:21565">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="374:21566">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="374:21567">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:21568" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:21569" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.716px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="374:21570" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[136px] top-[94px]" data-node-id="374:21574">
        <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.1] not-italic relative shrink-0 text-[#333] text-[28px] tracking-[-0.28px] w-[340px]" data-node-id="374:21575">
          Проверьте данные
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[28px] items-start left-[136px] top-[149px]" data-node-id="374:21576" data-name="Content">
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[802px]" data-node-id="374:21577">
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col items-start p-[36px] relative rounded-[28px] shrink-0 w-full" data-node-id="374:21578" data-name="Main info">
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="374:21579">
              <div className="[word-break:break-word] content-stretch flex gap-[20px] items-start leading-[1.2] not-italic relative shrink-0 w-full" data-node-id="374:21580">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative" data-node-id="374:21581">
                  <p className="font-['Tinkoff_Sans:Medium'] relative shrink-0 text-[#333] text-[24px] tracking-[-0.72px] w-full" data-node-id="374:21582">{trip.title}</p>
                  <div className="content-stretch flex font-['Neue_Haas_Unica:Regular'] gap-[8px] items-center relative shrink-0 text-[#79818c] text-[16px] w-full" data-node-id="374:21583">
                    <p className="relative shrink-0 uppercase w-[97px]" data-node-id="374:21584">
                      ID d4be07f3
                    </p>
                    <p className="relative shrink-0 uppercase w-[6px]" data-node-id="374:21585">
                      •
                    </p>
                    <p className="relative shrink-0 w-[199px]" data-node-id="374:21586">
                      Создана 25 ноября в 12:08
                    </p>
                  </div>
                </div>
                <button type="button"  className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#428bf9] text-[16px] text-right tracking-[-0.48px] w-[106px]" data-node-id="374:21587" onClick={()=>onEdit('form')}>
                  Редактировать
                </button>
              </div>
              <div className="bg-[#f2f2f2] h-[2px] relative shrink-0 w-full" data-node-id="374:21588" />
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[16px] items-start leading-[1.2] not-italic relative shrink-0 text-[16px] w-full" data-node-id="374:21589">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="374:21590">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="374:21591">
                    Город
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="374:21592">{trip.city}</p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="374:21593">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="374:21594">
                    Даты поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="374:21595">{trip.dates}</p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="374:21596">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="374:21597">
                    Проект
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="374:21598">{trip.project}</p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="374:21599">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="374:21600">
                    Цель поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="374:21601">{trip.purpose}</p>
                </div>
              </div>
            </div>
          </div>
          {!trip.skipFlight&&(<div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[20px] items-start p-[36px] relative rounded-[28px] shrink-0 w-full" data-node-id="374:21602">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="374:21603">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="374:21604">
                <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.72px] whitespace-nowrap" data-node-id="374:21605">
                  Транспорт
                </p>
              </div>
              <button type="button"  className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] text-right tracking-[-0.48px] whitespace-nowrap" data-node-id="374:21606" onClick={()=>onEdit('flight')}>
                Редактировать
              </button>
            </div>
            <div className="bg-[#f2f2f2] h-[2px] relative shrink-0 w-full" data-node-id="374:21607" />
            <div className="bg-white content-stretch flex items-start relative rounded-[16px] shrink-0 w-full" data-node-id="374:21608">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="374:21609">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:21610">
                  <div className="relative shrink-0 size-[40px]" data-node-id="374:21611">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={trip.flight.airline} width="40" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:21612" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:21613">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:21614">{trip.flight.departure}</p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:21615" data-name="Departure">
                        <p className="relative shrink-0 w-full" data-node-id="374:21616">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:21617">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:21618">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:21619">
                        В пути: 1 ч 40 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:21620">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:21621">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:21622" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:21623">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:21624">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:21625">
                          SVO
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:21626">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:21627">
                          KZN
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:21628">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:21629">{trip.flight.arrival}</p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:21630" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:21631">
                          Казань
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:21632">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:21633">
                  <div className="relative shrink-0 size-[40px]" data-node-id="374:21634">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={trip.flight.returnAirline} width="40" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:21635" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:21636">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:21637">{trip.flight.returnDeparture}</p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:21638" data-name="Departure">
                        <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:21639">
                          Казань
                        </p>
                        <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:21640">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:21641">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:21642">
                        В пути: 1 ч 50 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:21643">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:21644">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:21645" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:21646">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:21647">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:21648">
                          KZN
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:21649">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:21650">
                          SVO
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:21651">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:21652">{trip.flight.returnArrival}</p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:21653" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:21654">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:21655">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>)}
          {!trip.skipHotel&&(<div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[20px] h-[275px] items-start p-[36px] relative rounded-[28px] shrink-0 w-full" data-node-id="374:21656">
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="374:21657">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[318px]" data-node-id="374:21658">
                <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.72px] w-full" data-node-id="374:21659">
                  Проживание
                </p>
              </div>
              <button type="button"  className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] text-right tracking-[-0.48px] whitespace-nowrap" data-node-id="374:21660" onClick={()=>onEdit('hotel')}>
                Редактировать
              </button>
            </div>
            <div className="bg-[#f2f2f2] h-[2px] relative shrink-0 w-full" data-node-id="374:21661" />
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="374:21662">
              <div className="content-stretch flex flex-[1_0_0] gap-[17px] items-center min-w-px relative self-stretch" data-node-id="374:21663">
                <div className="h-full relative rounded-[12px] shrink-0 w-[200px]" data-node-id="374:21664">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={trip.hotel.image} />
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={trip.hotel.image} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[352px]" data-node-id="374:21665">
                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="374:21666">
                    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="374:21667">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[18px] tracking-[-0.36px] whitespace-nowrap" data-node-id="374:21668">{trip.hotel.name}</p>
                      <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:21669">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="374:21670">
                          4
                        </p>
                        <div className="relative shrink-0 size-[16px]" data-node-id="374:21671" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                        </div>
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] min-w-full not-italic relative shrink-0 text-[#79818c] text-[16px] w-[min-content]" data-node-id="374:21673">{trip.hotel.address}</p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[154px]" data-node-id="374:21674">
                    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="374:21675">
                      <div className="relative shrink-0 size-[20px]" data-node-id="374:21676" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[16px] whitespace-nowrap" data-node-id="374:21679">
                        3 ночи
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full" data-node-id="374:21680">
                      <div className="relative shrink-0 size-[20px]" data-node-id="374:21681" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[16px] whitespace-nowrap" data-node-id="374:21685">
                        Завтрак включен
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="374:21686">
                      <div className="relative shrink-0 size-[20px]" data-node-id="374:21687" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[16px] whitespace-nowrap" data-node-id="374:21689">{`${trip.hotel.distance} до офиса`}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>)}
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[446px]" data-node-id="374:21690" data-name="Right bar">
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[16px] items-start p-[36px] relative rounded-[24px] shrink-0 w-full" data-node-id="374:21691">
            <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.1] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.24px] w-[340px]" data-node-id="374:21692">
              Согласует
            </p>
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="374:21693" data-name="Lead info">
              <div className="relative rounded-[12px] shrink-0 size-[64px]" data-node-id="374:21694" data-name="Picture">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
                  <img alt="" className="absolute left-[-6.1%] max-w-none size-[115.62%] top-[-9.52%]" src={imgPicture} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[16px] w-[175px]" data-node-id="374:21695" data-name="Name">
                <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] w-full" data-node-id="374:21696">
                  Большой Босс
                </p>
                <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] w-full" data-node-id="374:21697">
                  Руководитель команды
                </p>
              </div>
            </div>
          </div>
          <div className="drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] h-[198px] overflow-clip relative rounded-[24px] shrink-0 w-full" data-node-id="374:21698" data-name="Expences">
            <div className="absolute bg-white h-[198px] left-0 rounded-[16px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-0 w-[446px]" data-node-id="374:21699" />
            <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[36px] top-[36px] w-[368px]" data-node-id="374:21700">
              <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.1] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.24px] w-[340px]" data-node-id="374:21701">
                Командировочные расходы
              </p>
              <div className="content-stretch flex gap-[40px] items-center relative shrink-0" data-node-id="374:21702">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[100px]" data-node-id="374:21703">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="374:21704">
                    Суточные
                  </p>
                  <div className="content-stretch flex items-baseline relative shrink-0 w-full" data-node-id="374:21705">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[18px] whitespace-nowrap" data-node-id="374:21706">
                      1 000 ₽
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[121px]" data-node-id="374:21707">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="374:21708">
                    Трансфер
                  </p>
                  <div className="content-stretch flex items-baseline relative shrink-0 w-full" data-node-id="374:21709">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[18px] whitespace-nowrap" data-node-id="374:21710">
                      3 000 ₽
                    </p>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] w-[269px]" data-node-id="374:21711">
                Средства перечисляются отдельно после согласования командировки
              </p>
            </div>
            <div className="absolute h-[229px] left-[297px] top-[73px] w-[238px]" data-node-id="374:21712">
              <div className="absolute inset-[-6.59%_-6.34%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse15} />
              </div>
            </div>
            <div className="absolute flex h-[115.715px] items-center justify-center left-[349px] top-[103px] w-[119.007px]" data-node-id="374:21713">
              <div className="flex-none rotate-[4.01deg]">
                <div className="h-[108.163px] relative w-[111.712px]" data-name="Mirrored Charcoal Wallet with Cards 1">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[134.38%] left-[-47.52%] max-w-none top-[-14.1%] w-[195.17%]" src={imgMirroredCharcoalWalletWithCards1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button type="button" onClick={onSubmit} className="bg-[#ffdd2d] content-stretch flex h-[52px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21714">
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21715">
              Отправить на согласование
            </p>
          </button>
        </div>
      </div>
    </div>
</LongScreen>
  );
}
