import React,{useState} from "react";
import "./Flow.css";
import DesignScrollbar from "./DesignScrollbar";
const assetPathPrefix = "./assets/flow/2";
const imgPhoto = `${assetPathPrefix}/2362f.png`;
const imgEllipse5 = `${assetPathPrefix}/8581a.png`;
const imgEllipse6 = `${assetPathPrefix}/2cb92.png`;
const imgPhoto1 = "./assets/flow/5/3ec96.png";
const imgEllipse7 = `${assetPathPrefix}/284e7.png`;
const imgPhoto2 = `${assetPathPrefix}/a3cbf.png`;
const imgPhoto3 = `${assetPathPrefix}/74d2b.png`;
const imgEllipse8 = `${assetPathPrefix}/a655b.png`;
const imgEllipse9 = `${assetPathPrefix}/1a5d2.png`;
const imgLogo = `${assetPathPrefix}/ec5a4.svg`;
const imgGroup = `${assetPathPrefix}/577a6.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/31c55.svg`;
const imgFrame35 = `${assetPathPrefix}/2526a.svg`;
const imgGroup1 = `${assetPathPrefix}/42fae.svg`;
const imgCloseButton = `${assetPathPrefix}/e9e5d.svg`;
const imgFrame1948754592 = `${assetPathPrefix}/8e4db.svg`;
const imgFrame = `${assetPathPrefix}/edc70.svg`;
const imgFrame1 = `${assetPathPrefix}/b983e.svg`;
const imgFrame2 = `${assetPathPrefix}/fdb89.svg`;
const imgFrame3 = `${assetPathPrefix}/f7eed.svg`;
const imgEllipse3 = `${assetPathPrefix}/b420d.svg`;
const imgFrame4 = `${assetPathPrefix}/c6aef.svg`;
const imgFrame5 = `${assetPathPrefix}/24208.svg`;
const imgCarbonLocationFilled = `${assetPathPrefix}/a4c26.svg`;

export default function AllVariants({onClose,onChoose,tripTitle,city,dates}) {
  return (
    <div className="bg-[#f9fafa] overflow-clip relative rounded-[32px] size-full search-screen flow-frame-2" data-node-id="374:19537" data-name="2">
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="374:19538" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:19539" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="374:19540" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:19543" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="374:19544" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:19545" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:19546" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:19550" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="374:19551">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="374:19552">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:19557" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="374:19558" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:19562" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="374:19563" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="374:19574" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:19575" data-name="Bread crumbs">
          <button type="button" data-nav-trips="true" className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:19576">Мои командировки</button>
          <div className="relative shrink-0 size-[16px]" data-node-id="374:19577">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:19581">
            {tripTitle}
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:19582" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="374:19583">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="374:19584">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="374:19585">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:19586" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:19587" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.717px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="374:19588" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f9f9f9] content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[778px] items-start left-[136px] p-[32px] rounded-[32px] top-[94px] w-[1276px]" data-node-id="374:19592" data-name="Bundles">
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="374:19593">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="374:19594" data-name="Title">
            <p className="font-['Tinkoff_Sans:Medium'] leading-[1.1] relative shrink-0 text-[#333] text-[22px] whitespace-nowrap" data-node-id="374:19595">
              Выберите вариант поездки
            </p>
            <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] whitespace-pre" data-node-id="374:19596">{`Москва – Казань  •  8–11 декабря  •  3 ночи`}</p>
          </div>
          <button type="button" aria-label="Закрыть выбор" onClick={onClose} className="relative shrink-0 size-[40px]" data-node-id="374:19597" data-name="Close button">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCloseButton} />
          </button>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] h-[669px] items-start overflow-clip pt-[24px] relative shrink-0 w-full" style={{overflowY:"auto",scrollbarWidth:"none"}} data-node-id="374:19601">
          <div className="bg-white content-stretch flex gap-[26px] h-[188px] items-start p-[24px] relative rounded-[20px] shrink-0 w-full" data-node-id="374:19602" data-name="Trip card">
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="374:19603" data-name="Hotel">
              <div className="content-stretch flex gap-[20px] items-start relative self-stretch shrink-0" data-node-id="374:19604">
                <div className="h-full relative rounded-[12px] shrink-0 w-[232px]" data-node-id="374:19605" data-name="Photo">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgPhoto} />
                </div>
                <div className="absolute h-[6px] left-[97px] top-[122px] w-[38px]" data-node-id="374:19606">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754592} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[288px]" data-node-id="374:19611" data-name="Hotel info">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="374:19612" data-name="Title">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="374:19613" data-name="Name">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[20px] whitespace-nowrap" data-node-id="374:19614">
                      Venera Kazan City Hotel
                    </p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:19615" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="374:19616">
                        4
                      </p>
                      <div className="relative shrink-0 size-[16px]" data-node-id="374:19617" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-node-id="374:19619" data-name="Rating">
                    <div className="bg-[#00a328] content-stretch flex h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:19620">
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="374:19621">
                        9,8
                      </p>
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="374:19622">
                      2 027 оценок
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[199px]" data-node-id="374:19623" data-name="Characteristics">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:19624">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19625" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19629">
                      Завтрак включен
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:19630">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19631" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19633">
                      1 км от офиса
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="374:19634">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19635" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19638">
                      Казань, ул. Московская, 35
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="374:19639" />
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="374:19640">
              <div className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0 w-full" data-node-id="374:19641">
                <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="374:19642">
                  <div className="relative shrink-0 size-[36px]" data-node-id="374:19643">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse5} width="36" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="374:19644" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:19645">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19646">
                        07:30
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19647" data-name="Departure">
                        <p className="relative shrink-0 w-full" data-node-id="374:19648">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:19649">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:19650">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:19651">
                        В пути: 1 ч 40 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:19652">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:19653">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:19654" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:19655">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:19656">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19657">
                          SVO
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:19658">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19659">
                          KZN
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:19660">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19661">
                        09:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19662" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:19663">
                          Казань
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:19664">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="374:19665">
                  <div className="relative shrink-0 size-[36px]" data-node-id="374:19666">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse6} width="36" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="374:19667" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:19668">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19669">
                        17:20
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19670" data-name="Departure">
                        <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:19671">
                          Казань
                        </p>
                        <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:19672">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:19673">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:19674">
                        В пути: 1 ч 50 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:19675">
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:19676">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:19677" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="374:19678">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:19679">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19680">
                          KZN
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:19681">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19682">
                          SVO
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:19683">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19684">
                        19:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19685" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="374:19686">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="374:19687">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="374:19688" />
            <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-node-id="374:19689" data-name="Price">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="374:19690">
                <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:19691">
                  <div className="relative shrink-0 size-[16px]" data-node-id="374:19692" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                  </div>
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19694">
                    1 место
                  </p>
                </div>
                <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:19695">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="374:19696">
                    <div className="relative shrink-0 size-[14.4px]" data-node-id="374:19697" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[160px]" data-node-id="374:19699" data-name="Price">
                <button type="button" onClick={()=>onChoose(0)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:19700" data-name="Button">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:19701">
                    Выбрать
                  </p>
                </button>
              </div>
            </div>
            <div className="absolute content-stretch flex h-[22px] items-center left-[24px] p-[8px] rounded-[100px] top-[-10px]" data-node-id="374:19702" style={{ backgroundImage: "linear-gradient(108.19227814908484deg, rgb(0, 163, 40) 11.089%, rgba(0, 163, 40, 0.63) 97.014%)" }} data-name="Badge">
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="374:19703">
                Оптимальный
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex gap-[26px] h-[208px] items-start p-[24px] relative rounded-[20px] shrink-0 w-full" data-node-id="374:19704" data-name="Trip card">
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="374:19705" data-name="Hotel">
              <div className="content-stretch flex gap-[20px] items-start relative self-stretch shrink-0" data-node-id="374:19706">
                <div className="h-full relative rounded-[12px] shrink-0 w-[232px]" data-node-id="374:19707" data-name="Photo">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgPhoto1} />
                </div>
                <div className="absolute h-[6px] left-[97px] top-[122px] w-[38px]" data-node-id="374:19708">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754592} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[288px]" data-node-id="374:19713" data-name="Hotel info">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="374:19714" data-name="Title">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="374:19715" data-name="Name">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[20px] w-[240px]" data-node-id="374:19716">
                      DION INN Hotel
                    </p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:19717" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="374:19718">
                        4
                      </p>
                      <div className="relative shrink-0 size-[16px]" data-node-id="374:19719" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-node-id="374:19721" data-name="Rating">
                    <div className="bg-[#00a328] content-stretch flex h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:19722">
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="374:19723">
                        8,8
                      </p>
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="374:19724">
                      126 оценок
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[199px]" data-node-id="374:19725" data-name="Characteristics">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:19726">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19727" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19731">
                      Завтрак включен
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:19732">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19733" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19735">
                      100 м от офиса
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="374:19736">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19737" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[0] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19740">
                      <span className="leading-[1.2]">Казань, ул.</span>
                      <span className="leading-[1.2]">{` Фатыха Амирхана, д. 1И`}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="374:19741" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative" data-node-id="374:19742">
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="374:19743">
                <div className="relative shrink-0 size-[36px]" data-node-id="374:19744">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse7} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="374:19745" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:19746">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19747">
                      09:40
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19748" data-name="Departure">
                      <p className="relative shrink-0 w-full" data-node-id="374:19749">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19750">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:19751">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:19752">
                      В пути: 1 ч 40 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:19753">
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19754">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:19755" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19756">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:19757">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19758">
                        SVO
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:19759">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19760">
                        KZN
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:19761">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19762">
                      11:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19763" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="374:19764">
                        Казань
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19765">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="374:19766">
                <div className="relative shrink-0 size-[36px]" data-node-id="374:19767">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse6} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="374:19768" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:19769">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19770">
                      17:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19771" data-name="Departure">
                      <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:19772">
                        Казань
                      </p>
                      <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:19773">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:19774">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:19775">
                      В пути: 1 ч 50 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:19776">
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19777">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:19778" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19779">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:19780">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19781">
                        KZN
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:19782">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19783">
                        SVO
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:19784">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19785">
                      19:10
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19786" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="374:19787">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19788">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="374:19789" />
            <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-node-id="374:19790" data-name="Price">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="374:19791">
                <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:19792">
                  <div className="relative shrink-0 size-[16px]" data-node-id="374:19793" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                  </div>
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19795">
                    5 кг
                  </p>
                </div>
                <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:19796">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="374:19797">
                    <div className="relative shrink-0 size-[14.4px]" data-node-id="374:19798" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[160px]" data-node-id="374:19800" data-name="Price">
                <button type="button" onClick={()=>onChoose(1)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:19801" data-name="Button">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:19802">
                    Выбрать
                  </p>
                </button>
              </div>
            </div>
            <div className="absolute content-stretch flex h-[22px] items-center left-[24px] p-[8px] rounded-[100px] top-[-10px]" data-node-id="374:19803" style={{ backgroundImage: "linear-gradient(109.57142757065466deg, rgb(152, 108, 255) 11.089%, rgba(152, 108, 255, 0.63) 97.014%)" }} data-name="Badge">
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="374:19804">
                Близко к офису
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex gap-[26px] h-[188px] items-start p-[24px] relative rounded-[20px] shrink-0 w-full" data-node-id="374:19805" data-name="Trip card">
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="374:19806" data-name="Hotel">
              <div className="content-stretch flex gap-[20px] items-start relative self-stretch shrink-0" data-node-id="374:19807">
                <div className="h-full relative rounded-[12px] shrink-0 w-[232px]" data-node-id="374:19808" data-name="Photo">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgPhoto2} />
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgPhoto3} />
                  </div>
                </div>
                <div className="absolute h-[6px] left-[97px] top-[122px] w-[38px]" data-node-id="374:19809">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754592} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[288px]" data-node-id="374:19814" data-name="Hotel info">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="374:19815" data-name="Title">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="374:19816" data-name="Name">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[20px] w-[240px]" data-node-id="374:19817">
                      Миллениум Панорама
                    </p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:19818" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="374:19819">
                        4
                      </p>
                      <div className="relative shrink-0 size-[16px]" data-node-id="374:19820" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-node-id="374:19822" data-name="Rating">
                    <div className="bg-[#00a328] content-stretch flex h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:19823">
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="374:19824">
                        9,5
                      </p>
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="374:19825">
                      326 оценок
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="374:19826" data-name="Characteristics">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:19827">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19828" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19832">
                      Завтрак включен
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:19833">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19834" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19836">
                      2 км от офиса
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="374:19837">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19838" data-name="carbon:location-filled">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonLocationFilled} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19841">
                      Казань, ул. Чернышевского, 21
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="374:19842" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative" data-node-id="374:19843">
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="374:19844">
                <div className="relative shrink-0 size-[36px]" data-node-id="374:19845">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse7} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="374:19846" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:19847">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19848">
                      06:40
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19849" data-name="Departure">
                      <p className="relative shrink-0 w-full" data-node-id="374:19850">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19851">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:19852">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:19853">
                      В пути: 1 ч 40 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:19854">
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19855">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:19856" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19857">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:19858">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19859">
                        SVO
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:19860">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19861">
                        KZN
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:19862">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19863">
                      08:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19864" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="374:19865">
                        Казань
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19866">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="374:19867">
                <div className="relative shrink-0 size-[36px]" data-node-id="374:19868">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse6} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="374:19869" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:19870">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19871">
                      13:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19872" data-name="Departure">
                      <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:19873">
                        Казань
                      </p>
                      <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:19874">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:19875">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:19876">
                      В пути: 1 ч 50 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:19877">
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19878">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:19879" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19880">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:19881">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19882">
                        KZN
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:19883">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19884">
                        SVO
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:19885">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19886">
                      15:10
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19887" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="374:19888">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19889">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="374:19890" />
            <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-node-id="374:19891" data-name="Price">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="374:19892">
                <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:19893">
                  <div className="relative shrink-0 size-[16px]" data-node-id="374:19894" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                  </div>
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19896">
                    5 кг
                  </p>
                </div>
                <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:19897">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="374:19898">
                    <div className="relative shrink-0 size-[14.4px]" data-node-id="374:19899" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[160px]" data-node-id="374:19901" data-name="Price">
                <button type="button" onClick={()=>onChoose(2)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:19902" data-name="Button">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:19903">
                    Выбрать
                  </p>
                </button>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex gap-[26px] h-[188px] items-start p-[24px] relative rounded-[20px] shrink-0 w-full" data-node-id="374:19904" data-name="Trip card">
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="374:19905" data-name="Hotel">
              <div className="content-stretch flex gap-[20px] items-start relative self-stretch shrink-0" data-node-id="374:19906">
                <div className="h-full relative rounded-[12px] shrink-0 w-[232px]" data-node-id="374:19907" data-name="Photo">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgPhoto2} />
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgPhoto3} />
                  </div>
                </div>
                <div className="absolute h-[6px] left-[97px] top-[122px] w-[38px]" data-node-id="374:19908">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754592} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[288px]" data-node-id="374:19913" data-name="Hotel info">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="374:19914" data-name="Title">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="374:19915" data-name="Name">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[20px] w-[240px]" data-node-id="374:19916">
                      Миллениум Панорама
                    </p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:19917" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="374:19918">
                        4
                      </p>
                      <div className="relative shrink-0 size-[16px]" data-node-id="374:19919" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-node-id="374:19921" data-name="Rating">
                    <div className="bg-[#00a328] content-stretch flex h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="374:19922">
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="374:19923">
                        9,5
                      </p>
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="374:19924">
                      326 оценок
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="374:19925" data-name="Characteristics">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:19926">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19927" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19931">
                      Завтрак включен
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="374:19932">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19933" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19935">
                      500 м от офиса
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="374:19936">
                    <div className="relative shrink-0 size-[20px]" data-node-id="374:19937" data-name="carbon:location-filled">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonLocationFilled} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19940">
                      Казань, ул. Чернышевского, 21
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="374:19941" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative" data-node-id="374:19942">
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="374:19943">
                <div className="relative shrink-0 size-[36px]" data-node-id="374:19944">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse8} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="374:19945" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:19946">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19947">
                      06:40
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19948" data-name="Departure">
                      <p className="relative shrink-0 w-full" data-node-id="374:19949">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19950">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:19951">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:19952">
                      В пути: 1 ч 40 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:19953">
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19954">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:19955" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19956">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:19957">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19958">
                        SVO
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:19959">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19960">
                        KZN
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:19961">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19962">
                      08:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19963" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="374:19964">
                        Казань
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19965">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="374:19966">
                <div className="relative shrink-0 size-[36px]" data-node-id="374:19967">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse9} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="374:19968" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="374:19969">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19970">
                      13:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19971" data-name="Departure">
                      <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="374:19972">
                        Казань
                      </p>
                      <p className="relative shrink-0 whitespace-nowrap" data-node-id="374:19973">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="374:19974">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="374:19975">
                      В пути: 1 ч 50 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="374:19976">
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19977">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="374:19978" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="374:19979">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="374:19980">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19981">
                        KZN
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="374:19982">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="374:19983">
                        SVO
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="374:19984">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="374:19985">
                      15:10
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="374:19986" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="374:19987">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="374:19988">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="374:19989" />
            <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-node-id="374:19990" data-name="Price">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="374:19991">
                <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:19992">
                  <div className="relative shrink-0 size-[16px]" data-node-id="374:19993" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                  </div>
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="374:19995">
                    5 кг
                  </p>
                </div>
                <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="374:19996">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="374:19997">
                    <div className="relative shrink-0 size-[14.4px]" data-node-id="374:19998" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[160px]" data-node-id="374:20000" data-name="Price">
                <button type="button" onClick={()=>onChoose(3)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:20001" data-name="Button">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="374:20002">
                    Выбрать
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
        <DesignScrollbar target={'[data-node-id="374:19601"]'} style={{left:1258,top:107}} height={661}/>
      </div>
    </div>
  );
}
