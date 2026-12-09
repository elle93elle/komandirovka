import React from "react";
import HotelResults from "./HotelResults";
const assetPathPrefix = "./assets";
const imgFrame1948754593 = `${assetPathPrefix}/2362f.png`;
const imgFrame1948754594 = `${assetPathPrefix}/3ec96.png`;
const imgFrame1948754595 = `${assetPathPrefix}/1b6d9.png`;
const imgFrame1948754596 = `${assetPathPrefix}/47f6f.png`;
const imgFrame1948754597 = `${assetPathPrefix}/9b506.png`;
const imgFrame1948754598 = `${assetPathPrefix}/74d2b.png`;
const imgMap = `${assetPathPrefix}/c2329.png`;
const imgLogo = `${assetPathPrefix}/98d76.svg`;
const imgGroup = `${assetPathPrefix}/45d68.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/7a629.svg`;
const imgFrame35 = `${assetPathPrefix}/2526a.svg`;
const imgGroup1 = `${assetPathPrefix}/d0e9a.svg`;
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

export default function HotelSearch({onClose,onChoose,tripTitle,city,dates}) {
  return (
    <div className="bg-[#fbfcfd] overflow-clip relative rounded-[32px] size-full search-screen hotel-search" data-node-id="368:5410" data-name="5">
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[516px] items-start left-[20px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="368:5411" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:5412" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="368:5413" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:5416" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="368:5417" data-name="Frame">
              <div className="absolute contents inset-[8.33%_8.33%_14.58%_8.33%]" data-node-id="368:5418" data-name="Mask group">
                <div className="absolute inset-[8.33%_8.33%_14.58%_8.33%]" data-node-id="368:5419" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:5423" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="368:5424">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="368:5425">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:5430" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="368:5431" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:5435" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="368:5436" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[120px] top-[20px] w-[1300px]" data-node-id="368:5439" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:5440" data-name="Bread crumbs">
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="368:5441">
            Мои командировки
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="368:5442">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="368:5446">
            {tripTitle}
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:5447" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="368:5448">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="368:5449">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="368:5450">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="368:5451" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="368:5452" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.717px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="368:5453" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f9f9f9] h-[798px] left-[120px] rounded-[28px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-[82px] w-[1300px]" data-node-id="368:5457" />
      <div className="absolute content-stretch flex items-start justify-between left-[152px] top-[114px] w-[1236px]" data-node-id="368:5458">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="368:5459" data-name="Title">
          <p className="font-['Tinkoff_Sans:Medium'] leading-[1.1] relative shrink-0 text-[#333] text-[24px] whitespace-nowrap" data-node-id="368:5460">
            Выберите отель
          </p>
          <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] whitespace-pre" data-node-id="368:5461">{`Москва – ${city}  •  ${dates}  •  3 ночи`}</p>
        </div>
        <button type="button" aria-label="Закрыть выбор" onClick={onClose} className="relative shrink-0 size-[40px]" data-node-id="368:5462" data-name="Close button">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCloseButton} />
        </button>
      </div>
      <HotelResults onChoose={onChoose}/>
    </div>
  );
}
