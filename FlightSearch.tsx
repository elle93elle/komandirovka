import DesignScrollbar from "./DesignScrollbar";
import React, {useState} from "react";
import "./SearchScreens.css";
const assetPathPrefix = "./assets";
const imgCharmTick = `${assetPathPrefix}/e251f.svg`;
const imgEllipse5 = `${assetPathPrefix}/f01af.png`;
const imgEllipse6 = `${assetPathPrefix}/edf8d.png`;
const imgEllipse7 = `${assetPathPrefix}/89155.png`;
const imgEllipse8 = `${assetPathPrefix}/3e189.png`;
const imgEllipse9 = `${assetPathPrefix}/40d2d.png`;
const imgEllipse10 = `${assetPathPrefix}/a6cfa.png`;
const imgEllipse11 = `${assetPathPrefix}/62274.png`;
const imgLogo = `${assetPathPrefix}/98d76.svg`;
const imgGroup = `${assetPathPrefix}/5d263.svg`;
const imgGroup3 = `${assetPathPrefix}/37141.svg`;
const imgKeylineIconsCircleQuestionFill = `${assetPathPrefix}/61984.svg`;
const imgBasilSettingsSolid = `${assetPathPrefix}/7a629.svg`;
const imgFrame35 = `${assetPathPrefix}/ef093.svg`;
const imgGroup1 = `${assetPathPrefix}/66e61.svg`;
const imgCloseButton = `${assetPathPrefix}/e9e5d.svg`;
const imgFrame1948754568 = `${assetPathPrefix}/5385f.svg`;
const imgIcon = `${assetPathPrefix}/c1812.svg`;
const imgIcon1 = `${assetPathPrefix}/aa202.svg`;
const imgFluentArrowSort16Filled = `${assetPathPrefix}/9e370.svg`;
const imgEllipse3 = `${assetPathPrefix}/b420d.svg`;
const imgFrame = `${assetPathPrefix}/c6aef.svg`;
const imgFrame1 = `${assetPathPrefix}/24208.svg`;
const imgFrame2 = `${assetPathPrefix}/89bf2.svg`;

type CheckboxProps = {
  className?: string;
 label?: string;
  state?: "Default" | "Active";
};

function Checkbox({className,label,state="Active"}:CheckboxProps){return <input type="checkbox" aria-label={label} className="flight-filter-checkbox" defaultChecked={state==="Active"}/>;}

export default function FlightSearch({onClose,onChoose,tripTitle,city,dates}) {
 const [limit,setLimit]=useState(false);
 const [filterVersion,setFilterVersion]=useState(0);
  return (
    <div className="bg-[#fbfcfd] overflow-clip relative rounded-[32px] size-full search-screen flight-search" data-node-id="368:4576" data-name="4">
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col gap-[516px] items-start left-[20px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="368:4577" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4578" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="368:4579" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4582" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="368:4583" data-name="Frame">
              <div className="absolute contents inset-[8.33%_8.33%_14.58%_8.33%]" data-node-id="368:4584" data-name="Mask group">
                <div className="absolute inset-[8.33%_8.33%_14.58%_8.33%]" data-node-id="368:4585" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4589" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="368:4590">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="368:4591">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4596" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="368:4597" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4601" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="368:4602" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[120px] top-[20px] w-[1300px]" data-node-id="368:4605" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4606" data-name="Bread crumbs">
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="368:4607">
            Мои командировки
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="368:4608">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="368:4612">
            {tripTitle}
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4613" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="368:4614">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="368:4615">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="368:4616">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="368:4617" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="368:4618" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.716px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="368:4619" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f9f9f9] h-[798px] left-[120px] rounded-[28px] shadow-[0px_0px_9px_0px_rgba(147,147,147,0.22)] top-[82px] w-[1300px]" data-node-id="368:4623" />
      <DesignScrollbar target={'[data-node-id="368:4711"]'} style={{right:34,top:187}} height={661}/>
      <div className="absolute content-stretch flex items-start justify-between left-[152px] top-[114px] w-[1236px]" data-node-id="368:4625">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="368:4626" data-name="Title">
          <p className="font-['Tinkoff_Sans:Medium'] leading-[1.1] relative shrink-0 text-[#333] text-[24px] whitespace-nowrap" data-node-id="368:4627">
            Выберите авиабилеты
          </p>
          <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] whitespace-pre" data-node-id="368:4628">{`Москва – ${city}  •  ${dates}  •  3 ночи`}</p>
        </div>
        <button type="button" aria-label="Закрыть выбор" onClick={onClose} className="relative shrink-0 size-[40px]" data-node-id="368:4629" data-name="Close button">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCloseButton} />
        </button>
      </div>
      <div className="absolute content-stretch flex gap-[24px] h-[665px] items-start left-[152px] overflow-clip top-[183px] w-[1236px]" data-node-id="368:4633">
        <div className="bg-white content-stretch flex flex-col h-[665px] items-end p-[24px] relative rounded-[16px] shrink-0 w-[290px]" data-node-id="368:4634" data-name="Filters">
          <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="368:4635" data-name="Container">
            <div className="[word-break:break-word] content-stretch flex items-start justify-between not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4636" data-name="Title">
              <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[16px]" data-node-id="368:4637">
                Фильтры
              </p>
              <button type="button" style={{background:"transparent",padding:0}} onClick={()=>{setLimit(false);setFilterVersion(v=>v+1)}} className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px]" data-node-id="368:4638">
                Сбросить
              </button>
            </div>
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" key={filterVersion} data-node-id="368:4639" data-name="Parametrs">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="368:4640">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="368:4641">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4642">
                    В рамках лимита
                  </p>
                  <button type="button" className="flight-limit-switch" role="switch" aria-label="В рамках лимита" aria-checked={limit} onClick={()=>setLimit(v=>!v)}><span/></button>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="368:4645">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="368:4646">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4647">
                    Пересадки
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="368:4648" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="368:4650" />
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[141px]" data-node-id="368:4651">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="368:4652">
                    <Checkbox label="Прямые рейсы" className="bg-[#ffdd2d] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[4px] shrink-0 size-[20px]" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4654">
                      Прямые рейсы
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="368:4655">
                    <Checkbox label="1 пересадка" className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4657">
                      1 пересадка
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="368:4658">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="368:4659">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4660">
                    Багаж
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="368:4661" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="368:4663" />
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[141px]" data-node-id="368:4664">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4665">
                    <Checkbox label="Без багажа" className="bg-[#ffdd2d] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[4px] shrink-0 size-[20px]" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4667">
                      Без багажа
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4668">
                    <Checkbox label="С багажом" className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4670">
                      С багажом
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="368:4671">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="368:4672">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4673">
                    Отправление
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="368:4674" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="368:4676" />
                <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[141px]" data-node-id="368:4677">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4678">
                    <Checkbox label="Ранним утром" className="bg-[#ffdd2d] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[4px] shrink-0 size-[20px]" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4680">
                      Ранним утром
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4681">
                    <Checkbox label="Утром" className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4683">
                      Утром
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4684">
                    <Checkbox label="Днем" className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4686">
                      Днем
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4687">
                    <Checkbox label="Вечером" className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4689">
                      Вечером
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4690">
                    <Checkbox label="Поздним вечером" className="relative shrink-0 size-[20px]" state="Default" />
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4692">
                      Поздним вечером
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="368:4693">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="368:4694">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4695">
                    Авиакомпании
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="368:4696" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="368:4698" />
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="368:4699">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="368:4700">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4701">
                    Время в полете
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="368:4702" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                  </div>
                </div>
                <div className="bg-[#dfdfdf] h-px relative shrink-0 w-full" data-node-id="368:4704" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" style={{height:665,overflowY:"auto",paddingRight:0,scrollbarWidth:"none"}} tabIndex={0} role="region" aria-label="Список перелётов" data-node-id="368:4711">
          <div className="content-stretch flex h-[19px] items-center justify-between relative shrink-0 w-full" data-node-id="368:4712" data-name="Result">
            <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="368:4713">
              Найдено {limit?2:4} рейса
            </p>
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4714">
              <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4715">
                Сначала рекомендованные
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="368:4716" data-name="fluent:arrow-sort-16-filled">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFluentArrowSort16Filled} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="368:4718" data-name="Flights list">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="368:4719" data-name="Flights in limit">
              <div className="bg-white content-stretch flex gap-[28px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4720">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="368:4721">
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4722">
                    <div className="relative shrink-0 size-[38px]" data-node-id="368:4723">
                      <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse5} width="38" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="368:4724" data-name="Flight info">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4725">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4726">
                          07:30
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4727" data-name="Departure">
                          <p className="relative shrink-0 w-full" data-node-id="368:4728">
                            Москва
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="368:4729">
                            8 дек, вт
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4730">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4731">
                          В пути: 1 ч 40 м
                        </p>
                        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4732">
                          <div className="relative shrink-0 size-[10px]" data-node-id="368:4733">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                          <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4734" />
                          <div className="relative shrink-0 size-[10px]" data-node-id="368:4735">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4736">
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4737">
                            SVO
                          </p>
                          <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4738">
                            Прямой
                          </p>
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4739">
                            KZN
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4740">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4741">
                          09:10
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4742" data-name="Arrival">
                          <p className="relative shrink-0 w-full" data-node-id="368:4743">
                            Казань
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="368:4744">
                            8 дек, вт
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4745">
                    <div className="relative shrink-0 size-[38px]" data-node-id="368:4746">
                      <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse6} width="38" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="368:4747" data-name="Flight info">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4748">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4749">
                          17:20
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4750" data-name="Departure">
                          <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="368:4751">
                            Казань
                          </p>
                          <p className="relative shrink-0 whitespace-nowrap" data-node-id="368:4752">
                            11 дек, пт
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4753">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4754">
                          В пути: 1 ч 50 м
                        </p>
                        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4755">
                          <div className="relative shrink-0 size-[10px]" data-node-id="368:4756">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                          <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4757" />
                          <div className="relative shrink-0 size-[10px]" data-node-id="368:4758">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4759">
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4760">
                            KZN
                          </p>
                          <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4761">
                            Прямой
                          </p>
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4762">
                            SVO
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4763">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4764">
                          19:10
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4765" data-name="Arrival">
                          <p className="relative shrink-0 w-full" data-node-id="368:4766">
                            Москва
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="368:4767">
                            11 дек, пт
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#dceaef] relative self-stretch shrink-0 w-px" data-node-id="368:4768" />
                <div className="content-stretch flex flex-col items-end justify-between relative self-stretch shrink-0 w-[184px]" data-node-id="368:4769" data-name="Price">
                  <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="368:4770">
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4771">
                      <div className="relative shrink-0 size-[16px]" data-node-id="368:4772" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4774">
                        1 место
                      </p>
                    </div>
                    <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4775">
                      <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="368:4776">
                        <div className="relative shrink-0 size-[14.4px]" data-node-id="368:4777" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="368:4779">
                    <button type="button" onClick={()=>onChoose(0)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4780" data-name="Button">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4781">
                        Выбрать
                      </p>
                    </button>
                  </div>
                </div>
                <div className="absolute content-stretch flex h-[22px] items-center left-[24px] p-[8px] rounded-[100px] top-[-9px]" data-node-id="368:4782" style={{ backgroundImage: "linear-gradient(108.19227814908484deg, rgb(0, 163, 40) 11.089%, rgba(0, 163, 40, 0.63) 97.014%)" }} data-name="Badge">
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="368:4783">
                    Оптимальный
                  </p>
                </div>
              </div>
              <div className="bg-white content-stretch flex gap-[28px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4784">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="368:4785">
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4786">
                    <div className="relative shrink-0 size-[38px]" data-node-id="368:4787">
                      <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse7} width="38" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="368:4788" data-name="Flight info">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4789">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4790">
                          11:45
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4791" data-name="Departure">
                          <p className="relative shrink-0 w-full" data-node-id="368:4792">
                            Москва
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="368:4793">
                            8 дек, вт
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4794">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4795">
                          В пути: 1 ч 40 м
                        </p>
                        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4796">
                          <div className="relative shrink-0 size-[10px]" data-node-id="368:4797">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                          <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4798" />
                          <div className="relative shrink-0 size-[10px]" data-node-id="368:4799">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4800">
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4801">
                            SVO
                          </p>
                          <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4802">
                            Прямой
                          </p>
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4803">
                            KZN
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4804">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4805">
                          13:25
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4806" data-name="Arrival">
                          <p className="relative shrink-0 w-full" data-node-id="368:4807">
                            Казань
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="368:4808">
                            8 дек, вт
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4809">
                    <div className="relative shrink-0 size-[40px]" data-node-id="368:4810">
                      <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgEllipse8} width="40" />
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="368:4811" data-name="Flight info">
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4812">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4813">
                          17:20
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4814" data-name="Departure">
                          <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="368:4815">
                            Казань
                          </p>
                          <p className="relative shrink-0 whitespace-nowrap" data-node-id="368:4816">
                            11 дек, пт
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4817">
                        <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4818">
                          В пути: 1 ч 50 м
                        </p>
                        <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4819">
                          <div className="relative shrink-0 size-[10px]" data-node-id="368:4820">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                          <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4821" />
                          <div className="relative shrink-0 size-[10px]" data-node-id="368:4822">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                          </div>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4823">
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4824">
                            KZN
                          </p>
                          <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4825">
                            Прямой
                          </p>
                          <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4826">
                            SVO
                          </p>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4827">
                        <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4828">
                          19:10
                        </p>
                        <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4829" data-name="Arrival">
                          <p className="relative shrink-0 w-full" data-node-id="368:4830">
                            Москва
                          </p>
                          <p className="relative shrink-0 w-full" data-node-id="368:4831">
                            11 дек, пт
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-[#dceaef] relative self-stretch shrink-0 w-px" data-node-id="368:4832" />
                <div className="content-stretch flex flex-col items-end justify-between relative self-stretch shrink-0 w-[184px]" data-node-id="368:4833" data-name="Price">
                  <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="368:4834">
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4835">
                      <div className="relative shrink-0 size-[16px]" data-node-id="368:4836" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4838">
                        5 кг
                      </p>
                    </div>
                    <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4839">
                      <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="368:4840">
                        <div className="relative shrink-0 size-[14.4px]" data-node-id="368:4841" data-name="Frame">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="368:4843">
                    <button type="button" onClick={()=>onChoose(1)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4844" data-name="Button">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4845">
                        Выбрать
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {!limit&&(<div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="368:4846" data-name="Warning">
              <div className="relative shrink-0 size-[20px]" data-node-id="368:4847" data-name="Frame">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
              </div>
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4851">
                Следующие варианты превышают лимит
              </p>
            </div>)}
            {!limit&&(<div className="bg-white content-stretch flex gap-[28px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4852" data-name="Flight over limit">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="368:4853">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4854">
                  <div className="relative shrink-0 size-[38px]" data-node-id="368:4855">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse9} width="38" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="368:4856" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4857">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4858">
                        06:55
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4859" data-name="Departure">
                        <p className="relative shrink-0 w-full" data-node-id="368:4860">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4861">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4862">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4863">
                        В пути: 1 ч 40 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4864">
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4865">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4866" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4867">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4868">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4869">
                          SVO
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4870">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4871">
                          KZN
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4872">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4873">
                        08:35
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4874" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="368:4875">
                          Казань
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4876">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4877">
                  <div className="relative shrink-0 size-[38px]" data-node-id="368:4878">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="38" src={imgEllipse6} width="38" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="368:4879" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4880">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4881">
                        17:20
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4882" data-name="Departure">
                        <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="368:4883">
                          Казань
                        </p>
                        <p className="relative shrink-0 whitespace-nowrap" data-node-id="368:4884">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4885">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4886">
                        В пути: 1 ч 50 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4887">
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4888">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4889" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4890">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4891">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4892">
                          KZN
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4893">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4894">
                          SVO
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4895">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4896">
                        19:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4897" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="368:4898">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4899">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#dceaef] relative self-stretch shrink-0 w-px" data-node-id="368:4900" />
              <div className="content-stretch flex flex-col items-end justify-between relative self-stretch shrink-0 w-[184px]" data-node-id="368:4901" data-name="Price">
                <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="368:4902">
                  <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4903">
                    <div className="relative shrink-0 size-[16px]" data-node-id="368:4904" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4906">
                      10 кг
                    </p>
                  </div>
                  <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4907">
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="368:4908">
                      <div className="relative shrink-0 size-[14.4px]" data-node-id="368:4909" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="368:4911">
                  <button type="button" onClick={()=>onChoose(2)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4912" data-name="Button">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4913">
                      Выбрать
                    </p>
                  </button>
                </div>
              </div>
            </div>)}
            {!limit&&(<div className="bg-white content-stretch flex gap-[28px] items-start p-[24px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4914" data-name="Flight over limit">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative self-stretch" data-node-id="368:4915">
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4916">
                  <div className="relative shrink-0 size-[40px]" data-node-id="368:4917">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgEllipse10} width="40" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="368:4918" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4919">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4920">
                        06:55
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4921" data-name="Departure">
                        <p className="relative shrink-0 w-full" data-node-id="368:4922">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4923">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4924">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4925">
                        В пути: 1 ч 40 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4926">
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4927">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4928" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4929">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4930">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4931">
                          SVO
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4932">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4933">
                          KZN
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4934">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4935">
                        08:35
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4936" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="368:4937">
                          Казань
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4938">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4939">
                  <div className="relative shrink-0 size-[40px]" data-node-id="368:4940">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgEllipse11} width="40" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-end min-w-px relative" data-node-id="368:4941" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4942">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4943">
                        17:20
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4944" data-name="Departure">
                        <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="368:4945">
                          Казань
                        </p>
                        <p className="relative shrink-0 whitespace-nowrap" data-node-id="368:4946">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4947">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4948">
                        В пути: 1 ч 50 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4949">
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4950">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4951" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4952">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4953">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4954">
                          KZN
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4955">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4956">
                          SVO
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4957">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4958">
                        19:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4959" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="368:4960">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4961">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-[#dceaef] relative self-stretch shrink-0 w-px" data-node-id="368:4962" />
              <div className="content-stretch flex flex-col items-end justify-between relative self-stretch shrink-0 w-[184px]" data-node-id="368:4963" data-name="Price">
                <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="368:4964">
                  <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4965">
                    <div className="relative shrink-0 size-[16px]" data-node-id="368:4966" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4968">
                      10 кг
                    </p>
                  </div>
                  <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4969">
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="368:4970">
                      <div className="relative shrink-0 size-[14.4px]" data-node-id="368:4971" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="368:4973">
                  <button type="button" onClick={()=>onChoose(3)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4974" data-name="Button">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4975">
                      Выбрать
                    </p>
                  </button>
                </div>
              </div>
            </div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
