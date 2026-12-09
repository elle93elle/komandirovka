import LongScreen from "./LongScreen";
import React,{useState} from "react";
import "./Flow.css";
import DesignScrollbar from "./DesignScrollbar";
const assetPathPrefix = "./assets/flow/9";
const imgEllipse5 = `${assetPathPrefix}/e5c46.png`;
const imgEllipse6 = `${assetPathPrefix}/62274.png`;
const imgRectangle45 = `${assetPathPrefix}/1b6d9.png`;
const imgRectangle46 = `${assetPathPrefix}/2362f.png`;
const imgPicture = `${assetPathPrefix}/b04ed.png`;
const imgMirroredCharcoalWalletWithCards1 = `${assetPathPrefix}/07710.png`;
const imgChatGpt920261613111 = `${assetPathPrefix}/51b34.png`;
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
const imgEllipse22 = `${assetPathPrefix}/c8fd8.svg`;
const imgEllipse23 = `${assetPathPrefix}/5fbbb.svg`;
const imgEllipse15 = `${assetPathPrefix}/08b53.svg`;
const imgEllipse16 = `${assetPathPrefix}/81f56.svg`;
const imgFrame1948754640 = `${assetPathPrefix}/13ea5.svg`;
const imgFrame1948754641 = `${assetPathPrefix}/94a79.svg`;
const imgEllipse12 = `${assetPathPrefix}/870cb.svg`;
const imgGroup4 = `${assetPathPrefix}/d6503.svg`;

export default function TripDetails({trip,onEdit,onSubmit,onHistory,onDocument,editing=false,changed=false,history=[["Командировка согласована","Вчера, 14:33"],["Заявка отправлена на согласование","Вчера, 12:08"]]}) {
  return (<LongScreen startTop={editing?(changed?149:172):94}>
    <div className={`bg-[#f9fafa] overflow-clip relative rounded-[32px] w-full h-[1031px] flow-frame-9 ${history[0][0].includes('повторное')?'flow-resubmitted':''} ${editing?changed?'flow-edit-page flow-edit-changed':'flow-edit-page flow-edit-initial':''}`} data-node-id="374:21716" data-name="9">
      <div className="absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-[28px] w-[80px]" data-node-id="374:21717" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:21718" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="374:21719" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21722" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="374:21723" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:21724" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:21725" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21729" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="374:21730">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="374:21731">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21736" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="374:21737" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21741" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="374:21742" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="374:21753" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:21754" data-name="Bread crumbs">
          <button type="button" data-nav-trips="true" className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21755">Мои командировки</button>
          <div className="relative shrink-0 size-[16px]" data-node-id="374:21756">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21760">{editing?'Редактирование поездки':trip.title}</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:21761" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="374:21762">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="374:21763">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="374:21764">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:21765" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:21766" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.716px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="374:21767" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {editing&&<header className="edit-trip-title"><h1>{changed?'Проверьте данные':'Измените данные поездки'}</h1>{!changed&&<p>Редактирование поездки требует повторного согласования</p>}</header>}
<div className="absolute content-stretch flex gap-[28px] items-start left-[136px] top-[94px]" data-node-id="374:21771" data-name="Content">
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[802px]" data-node-id="374:21772">
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col items-start p-[36px] relative rounded-[28px] shrink-0 w-full" data-node-id="374:21773" data-name="Main info">
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="374:21774">
              <div className="[word-break:break-word] content-stretch flex gap-[20px] items-start leading-[1.2] not-italic relative shrink-0 w-full" data-node-id="374:21775">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative" data-node-id="374:21776">
                  <p className="font-['Tinkoff_Sans:Medium'] relative shrink-0 text-[#333] text-[24px] tracking-[-0.72px] w-full" data-node-id="374:21777">{trip.title}</p>
                  <div className="content-stretch flex font-['Neue_Haas_Unica:Regular'] gap-[8px] items-center relative shrink-0 text-[#79818c] text-[16px] w-full" data-node-id="374:21778">
                    <p className="relative shrink-0 uppercase w-[97px]" data-node-id="374:21779">
                      ID d4be07f3
                    </p>
                    <p className="relative shrink-0 uppercase w-[6px]" data-node-id="374:21780">
                      •
                    </p>
                    <p className="relative shrink-0 w-[199px]" data-node-id="374:21781">
                      Создана 25 ноября в 12:08
                    </p>
                  </div>
                </div>
                <button type="button"  className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#428bf9] text-[16px] text-right tracking-[-0.48px] w-[106px]" data-node-id="374:21782" onClick={()=>onEdit('form')}>
                  Редактировать
                </button>
              </div>
              <div className="bg-[#f2f2f2] h-[2px] relative shrink-0 w-full" data-node-id="374:21783" />
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[16px] items-start leading-[1.2] not-italic relative shrink-0 text-[16px] w-full" data-node-id="374:21784">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="374:21785">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="374:21786">
                    Город
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="374:21787">{trip.city}</p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="374:21788">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="374:21789">
                    Даты поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="374:21790">{trip.dates}</p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="374:21791">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="374:21792">
                    Проект
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="374:21793">{trip.project}</p>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-node-id="374:21794">
                  <p className="relative shrink-0 text-[#79818c] w-[116px]" data-node-id="374:21795">
                    Цель поездки
                  </p>
                  <p className="relative shrink-0 text-[#333] whitespace-nowrap" data-node-id="374:21796">{trip.purpose}</p>
                </div>
              </div>
            </div>
          </div>
          {!trip.skipFlight&&(<div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[20px] items-start p-[36px] relative rounded-[28px] shrink-0 w-full" data-node-id="374:21797">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="374:21798">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="374:21799">
                <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.72px] whitespace-nowrap" data-node-id="374:21800">
                  Транспорт
                </p>{editing&&changed&&trip.flight.overLimit&&<span className="transport-over-limit">Выше лимита</span>}
              </div>
              <button type="button"  className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] text-right tracking-[-0.48px] whitespace-nowrap" data-node-id="374:21801" onClick={()=>onEdit('flight')}>
                Редактировать
              </button>
            </div>
            <div className="bg-[#f2f2f2] h-[2px] relative shrink-0 w-full" data-node-id="374:21802" />
            <div className="bg-white content-stretch flex items-start relative rounded-[16px] shrink-0 w-full" data-node-id="374:21803">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="374:21804">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:21805">
                  <div className="relative shrink-0 size-[40px]" data-node-id="374:21806">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={trip.flight.airline} width="40" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:21807" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:21808">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:21809">{trip.flight.departure}</p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:21810" data-name="Departure">
                        <p className="relative shrink-0 w-full" data-node-id="374:21811">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:21812">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:21813">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:21814">
                        В пути: 1 ч 40 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:21815">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:21816">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:21817" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:21818">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:21819">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:21820">
                          SVO
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:21821">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:21822">
                          KZN
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:21823">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:21824">{trip.flight.arrival}</p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:21825" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:21826">
                          Казань
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:21827">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:21828">
                  <div className="relative shrink-0 size-[40px]" data-node-id="374:21829">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={trip.flight.returnAirline} width="40" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="374:21830" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:21831">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:21832">{trip.flight.returnDeparture}</p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:21833" data-name="Departure">
                        <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:21834">
                          Казань
                        </p>
                        <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:21835">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:21836">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:21837">
                        В пути: 1 ч 50 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:21838">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:21839">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:21840" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:21841">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:21842">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:21843">
                          KZN
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:21844">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:21845">
                          SVO
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:21846">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:21847">{trip.flight.returnArrival}</p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:21848" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:21849">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:21850">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>)}
          {!trip.skipHotel&&(<div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[20px] h-[275px] items-start p-[36px] relative rounded-[28px] shrink-0 w-full" data-node-id="374:21851">
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="374:21852">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[318px]" data-node-id="374:21853">
                <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.72px] w-full" data-node-id="374:21854">
                  Проживание
                </p>
              </div>
              <button type="button"  className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] text-right tracking-[-0.48px] whitespace-nowrap" data-node-id="374:21855" onClick={()=>onEdit('hotel')}>
                Редактировать
              </button>
            </div>
            <div className="bg-[#f2f2f2] h-[2px] relative shrink-0 w-full" data-node-id="374:21856" />
            <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="374:21857">
              <div className="content-stretch flex flex-[1_0_0] gap-[17px] items-center min-w-px relative self-stretch" data-node-id="374:21858">
                <div className="h-full relative rounded-[12px] shrink-0 w-[200px]" data-node-id="374:21859">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={trip.hotel.image} />
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={trip.hotel.image} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[352px]" data-node-id="374:21860">
                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="374:21861">
                    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="374:21862">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[18px] tracking-[-0.36px] whitespace-nowrap" data-node-id="374:21863">{trip.hotel.name}</p>
                      <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:21864">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="374:21865">
                          4
                        </p>
                        <div className="relative shrink-0 size-[16px]" data-node-id="374:21866" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                        </div>
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] min-w-full not-italic relative shrink-0 text-[#79818c] text-[16px] w-[min-content]" data-node-id="374:21868">{trip.hotel.address}</p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[154px]" data-node-id="374:21869">
                    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="374:21870">
                      <div className="relative shrink-0 size-[20px]" data-node-id="374:21871" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[16px] whitespace-nowrap" data-node-id="374:21874">
                        3 ночи
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full" data-node-id="374:21875">
                      <div className="relative shrink-0 size-[20px]" data-node-id="374:21876" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[16px] whitespace-nowrap" data-node-id="374:21880">
                        Завтрак включен
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="374:21881">
                      <div className="relative shrink-0 size-[20px]" data-node-id="374:21882" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
                      </div>
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[16px] whitespace-nowrap" data-node-id="374:21884">{`${trip.hotel.distance} до офиса`}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>)}
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[446px]" data-node-id="374:21885" data-name="Right bar">
          <div className="bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[16px] items-start p-[36px] relative rounded-[24px] shrink-0 w-full" data-node-id="374:21886">
            <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.1] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.24px] w-[340px]" data-node-id="374:21887">
              Согласовал
            </p>
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="374:21888" data-name="Lead info">
              <div className="relative rounded-[12px] shrink-0 size-[64px]" data-node-id="374:21889" data-name="Picture">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
                  <img alt="" className="absolute left-[-6.1%] max-w-none size-[115.62%] top-[-9.52%]" src={imgPicture} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 text-[16px] w-[175px]" data-node-id="374:21890" data-name="Name">
                <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] w-full" data-node-id="374:21891">
                  Большой Босс
                </p>
                <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] w-full" data-node-id="374:21892">
                  Руководитель команды
                </p>
              </div>
            </div>
          </div>
          <div className="h-[239px] relative shrink-0 w-[446px]" data-node-id="374:21893">
            <div className="absolute bg-white h-[239px] left-0 rounded-[24px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-0 w-[446px]" data-node-id="374:21894" />
            <button type="button"  className="-translate-x-full [word-break:break-word] absolute font-['Neue_Haas_Unica:Regular'] leading-[1.2] left-[125px] not-italic text-[#428bf9] text-[16px] text-right top-[184px] tracking-[-0.48px] whitespace-nowrap" data-node-id="374:21895" onClick={onHistory}>
              Вся история
            </button>
            <p className="[word-break:break-word] absolute font-['Tinkoff_Sans:Medium'] leading-[1.1] left-[36px] not-italic text-[#333] text-[22px] top-[36px] tracking-[-0.22px] whitespace-nowrap" data-node-id="374:21896">
              История
            </p>
            <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] h-[33px] items-start left-[62px] not-italic top-[76px] w-[309px]" data-node-id="374:21897">
              <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[16px] w-full" data-node-id="374:21898">{history[0][0]}</p>
              <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="374:21899">{history[0][1]}</p>
            </div>
            <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[4px] h-[39px] items-start left-[62px] not-italic top-[129px] w-[136px]" data-node-id="374:21900">
              <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21901">{history[1][0]}</p>
              <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.1] min-w-full relative shrink-0 text-[#79818c] text-[14px] w-[min-content]" data-node-id="374:21902">{history[1][1]}</p>
            </div>
            <div className="absolute left-[37px] size-[8px] top-[79px]" data-node-id="374:21903">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse22} />
            </div>
            <div className="absolute left-[37px] size-[8px] top-[131px]" data-node-id="374:21904">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse23} />
            </div>
            <div className="absolute bg-[#e5e5e5] h-[28px] left-[40px] top-[95px] w-[2px]" data-node-id="374:21905" />
          </div>
          <div className="drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] h-[198px] overflow-clip relative rounded-[24px] shrink-0 w-full" data-node-id="374:21906" data-name="Expences">
            <div className="absolute bg-white h-[198px] left-0 rounded-[16px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-0 w-[446px]" data-node-id="374:21907" />
            <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[36px] top-[36px] w-[368px]" data-node-id="374:21908">
              <p className="[word-break:break-word] font-['Tinkoff_Sans:Medium'] leading-[1.1] not-italic relative shrink-0 text-[#333] text-[24px] tracking-[-0.24px] w-[340px]" data-node-id="374:21909">
                Командировочные расходы
              </p>
              <div className="content-stretch flex gap-[40px] items-center relative shrink-0" data-node-id="374:21910">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[100px]" data-node-id="374:21911">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="374:21912">
                    Суточные
                  </p>
                  <div className="content-stretch flex items-baseline relative shrink-0 w-full" data-node-id="374:21913">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[18px] whitespace-nowrap" data-node-id="374:21914">
                      1 000 ₽
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[121px]" data-node-id="374:21915">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] w-full" data-node-id="374:21916">
                    Трансфер
                  </p>
                  <div className="content-stretch flex items-baseline relative shrink-0 w-full" data-node-id="374:21917">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[18px] whitespace-nowrap" data-node-id="374:21918">
                      3 000 ₽
                    </p>
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] w-[269px]" data-node-id="374:21919">
                Средства перечисляются отдельно после согласования командировки
              </p>
            </div>
            <div className="absolute h-[229px] left-[297px] top-[73px] w-[238px]" data-node-id="374:21920">
              <div className="absolute inset-[-6.59%_-6.34%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse15} />
              </div>
            </div>
            <div className="absolute flex h-[115.715px] items-center justify-center left-[349px] top-[103px] w-[119.007px]" data-node-id="374:21921">
              <div className="flex-none rotate-[4.01deg]">
                <div className="h-[108.163px] relative w-[111.712px]" data-name="Mirrored Charcoal Wallet with Cards 1">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[134.38%] left-[-47.52%] max-w-none top-[-14.1%] w-[195.17%]" src={imgMirroredCharcoalWalletWithCards1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {!editing&&(<div className="drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] h-[234px] overflow-clip relative rounded-[24px] shrink-0 w-full" data-node-id="374:21922" data-name="Expences">
            <div className="absolute bg-white h-[361px] left-0 rounded-[16px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-0 w-[446px]" data-node-id="374:21923" />
            <p className="[word-break:break-word] absolute font-['Tinkoff_Sans:Medium'] leading-[1.1] left-[36px] not-italic text-[#333] text-[24px] top-[36px] tracking-[-0.24px] w-[340px]" data-node-id="374:21924">
              Документы
            </p>
            <div className="absolute h-[259px] left-[285px] top-[85px] w-[270px]" data-node-id="374:21925">
              <div className="absolute inset-[-5.83%_-5.59%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse16} />
              </div>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[36px] top-[78px] w-[266px]" data-node-id="374:21926">
              <button type="button" disabled={trip.skipFlight} onClick={()=>onDocument('flight')} className="content-stretch flex gap-[11px] items-center relative shrink-0" data-node-id="374:21927">
                <div className="relative shrink-0 size-[32px]" data-node-id="374:21928">
                  <div className="absolute inset-[-2.63%]">
                    <img alt="" className="block max-w-none size-full" src={imgFrame1948754640} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21933">
                  Авиабилеты
                </p>
              </button>
              <button type="button" disabled={trip.skipHotel} onClick={()=>onDocument('hotel')} className="content-stretch flex gap-[11px] items-center relative shrink-0 w-full" data-node-id="374:21934">
                <div className="relative shrink-0 size-[32px]" data-node-id="374:21935">
                  <div className="absolute inset-[-2.63%]">
                    <img alt="" className="block max-w-none size-full" src={imgFrame1948754641} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21939">
                  Подтверждение проживания
                </p>
              </button>
              <button type="button" onClick={()=>onDocument('order')} className="content-stretch flex gap-[11px] items-center relative shrink-0" data-node-id="374:21940">
                <div className="relative shrink-0 size-[32px]" data-node-id="374:21941">
                  <div className="absolute left-[-0.84px] size-[33.684px] top-[-0.84px]" data-node-id="374:21942">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse12} />
                  </div>
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[18px] top-1/2" data-node-id="374:21943">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15px] left-[calc(50%+0.14px)] top-[calc(50%+0.5px)] w-[12.273px]" data-node-id="374:21944">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15px] left-1/2 top-1/2 w-[12.273px]" data-node-id="374:21945">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup4} />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21950">
                  Приказ о командировке
                </p>
              </button>
            </div>
            <div className="absolute flex items-center justify-center left-[293px] size-[212.473px] top-[92px]" data-node-id="374:21951">
              <div className="flex-none rotate-[21.16deg]">
                <div className="relative size-[164.251px]" data-name="Изображение ChatGPT 9 дек. 2026 г., 16_13_11 1">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGpt920261613111} />
                </div>
              </div>
            </div>
          </div>)}{editing&&changed&&<button className="edit-trip-submit flow-primary" onClick={onSubmit}>Отправить на согласование</button>}
        </div>
      </div>
    </div>
</LongScreen>
  );
}
