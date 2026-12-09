import HotelResults from "./HotelResults";
import React,{useState} from "react";
import "./Flow.css";
import DesignScrollbar from "./DesignScrollbar";
const assetPathPrefix = "./assets/flow/5";
const imgFrame1948754593 = `${assetPathPrefix}/2362f.png`;
const imgFrame1948754594 = `${assetPathPrefix}/3ec96.png`;
const imgFrame1948754595 = `${assetPathPrefix}/1b6d9.png`;
const imgFrame1948754596 = `${assetPathPrefix}/47f6f.png`;
const imgFrame1948754597 = `${assetPathPrefix}/9b506.png`;
const imgFrame1948754598 = `${assetPathPrefix}/74d2b.png`;
const imgMap = `${assetPathPrefix}/c2329.png`;
const imgLogo = `${assetPathPrefix}/ec5a4.svg`;
const imgGroup = `${assetPathPrefix}/6f7a0.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/31c55.svg`;
const imgFrame35 = `${assetPathPrefix}/2526a.svg`;
const imgGroup1 = `${assetPathPrefix}/ff1c3.svg`;
const imgCloseButton = `${assetPathPrefix}/e9e5d.svg`;
const imgFrame = `${assetPathPrefix}/b3244.svg`;
const imgFrame1 = `${assetPathPrefix}/8c3d8.svg`;
const imgFrame2 = `${assetPathPrefix}/569da.svg`;
const imgFrame3 = `${assetPathPrefix}/c3a22.svg`;
const imgFrame1948754592 = `${assetPathPrefix}/94a22.svg`;
const imgFrame4 = `${assetPathPrefix}/42cff.svg`;
const imgFrame5 = `${assetPathPrefix}/0f638.svg`;
const imgFrame6 = `${assetPathPrefix}/fdb89.svg`;
const imgFrame7 = `${assetPathPrefix}/7bd7d.svg`;
const imgIcOutlineDirectionsWalk = `${assetPathPrefix}/6d790.svg`;
const imgFrame8 = `${assetPathPrefix}/e7584.svg`;
const imgFrame9 = `${assetPathPrefix}/c709b.svg`;
const imgFrame10 = `${assetPathPrefix}/36fc8.svg`;
const imgFrame11 = `${assetPathPrefix}/be7a7.svg`;
const imgHeroiconsSolidOfficeBuilding = `${assetPathPrefix}/7ce4c.svg`;

export default function HotelSearch({onClose,onChoose,tripTitle,city,dates,officeTime}) {
  return (
    <div className="bg-[#fbfcfd] overflow-clip relative rounded-[32px] size-full search-screen flow-frame-5" data-node-id="374:21021" data-name="5">
      <div className="absolute bg-[#f9f9f9] h-[778px] left-[136px] rounded-[28px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-[94px] w-[1276px]" data-node-id="374:21022" />
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.12)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="374:21023" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="374:21024" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="374:21025" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21028" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="374:21029" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:21030" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="374:21031" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21035" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="374:21036">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="374:21037">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21042" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="374:21043" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="374:21047" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="374:21048" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="374:21051" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:21052" data-name="Bread crumbs">
          <button type="button" data-nav-trips="true" className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21053">Мои командировки</button>
          <div className="relative shrink-0 size-[16px]" data-node-id="374:21054">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="374:21058">
            {tripTitle}
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="374:21059" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="374:21060">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="374:21061">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="374:21062">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:21063" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="374:21064" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.717px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="374:21065" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-start justify-between left-[172px] top-[130px] w-[1204px]" data-node-id="374:21069">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="374:21070" data-name="Title">
          <p className="font-['Tinkoff_Sans:Medium'] leading-[1.1] relative shrink-0 text-[#333] text-[28px] whitespace-nowrap" data-node-id="374:21071">
            Выберите отель
          </p>
          <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] whitespace-pre" data-node-id="374:21072">{`Москва – Казань  •  8–11 декабря  •  3 ночи`}</p>
        </div>
        <button type="button" aria-label="Закрыть выбор" onClick={onClose} className="relative shrink-0 size-[40px]" data-node-id="374:21073" data-name="Close button">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCloseButton} />
        </button>
      </div>
      <HotelResults dates={dates} officeTime={officeTime} onChoose={onChoose}/>
    </div>
  );
}
