import DesignScrollbar from "./DesignScrollbar";
import React, {useState} from "react";
import "./SearchScreens.css";
const assetPathPrefix = "./assets";
const imgPhoto = `${assetPathPrefix}/2362f.png`;
const imgEllipse5 = `${assetPathPrefix}/d2795.png`;
const imgEllipse6 = `${assetPathPrefix}/8a142.png`;
const imgPhoto1 = `${assetPathPrefix}/1b6d9.png`;
const imgEllipse7 = `${assetPathPrefix}/302bc.png`;
const imgPhoto2 = `${assetPathPrefix}/a3cbf.png`;
const imgPhoto3 = `${assetPathPrefix}/74d2b.png`;
const imgEllipse8 = `${assetPathPrefix}/a655b.png`;
const imgEllipse9 = `${assetPathPrefix}/1a5d2.png`;
const imgLogo = `${assetPathPrefix}/ec5a4.svg`;
const imgGroup = `${assetPathPrefix}/4020c.svg`;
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
    <div className="bg-[#f9fafa] overflow-clip relative rounded-[32px] size-full search-screen all-variants" data-node-id="368:4109" data-name="2">
      <div className="-translate-y-1/2 absolute bg-white content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[844px] items-start justify-between left-[28px] px-[16px] py-[20px] rounded-[28px] top-1/2 w-[80px]" data-node-id="368:4110" data-name="Side bar">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="368:4111" data-name="Side bar">
          <div className="relative shrink-0 size-[40px]" data-node-id="368:4112" data-name="Logo">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLogo} />
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4115" data-name="Menu item">
            <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="368:4116" data-name="Frame">
              <div className="absolute contents inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="368:4117" data-name="Mask group">
                <div className="absolute inset-[8.34%_8.33%_14.58%_8.34%]" data-node-id="368:4118" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-start p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4122" data-name="Menu item">
            <div className="relative shrink-0 size-[28px]" data-node-id="368:4123">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22px] left-1/2 top-1/2 w-[18px]" data-node-id="368:4124">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup3} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4129" data-name="Menu item">
            <div className="relative shrink-0 size-[24px]" data-node-id="368:4130" data-name="keyline-icons:circle-question-fill">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgKeylineIconsCircleQuestionFill} />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4134" data-name="Menu item">
          <div className="relative shrink-0 size-[24px]" data-node-id="368:4135" data-name="basil:settings-solid">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBasilSettingsSolid} />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[136px] top-[32px] w-[1276px]" data-node-id="368:4146" data-name="Top bar">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4147" data-name="Bread crumbs">
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="368:4148">
            Мои командировки
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="368:4149">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame35} />
          </div>
          <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[16px] whitespace-nowrap" data-node-id="368:4153">
            {tripTitle}
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="368:4154" data-name="Profile">
          <div className="[word-break:break-word] content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] gap-[4px] items-end leading-none not-italic relative shrink-0 text-[16px] w-[76px]" data-node-id="368:4155">
            <p className="relative shrink-0 text-[#333] text-right w-full" data-node-id="368:4156">{` Антон А.`}</p>
            <p className="relative shrink-0 text-[#79818c] w-full" data-node-id="368:4157">
              Дизайнер
            </p>
          </div>
          <div className="bg-[#f2f4f7] content-stretch flex items-start relative rounded-[12px] shrink-0 size-[46px]" data-node-id="368:4158" data-name="Avatar">
            <div className="overflow-clip relative rounded-[12px] shrink-0 size-[46px]" data-node-id="368:4159" data-name="Frame">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.717px] left-[calc(50%+6.6px)] top-[calc(50%+10.36px)] w-[43.196px]" data-node-id="368:4160" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#f9f9f9] content-stretch drop-shadow-[0px_0px_4.5px_rgba(147,147,147,0.22)] flex flex-col h-[778px] items-start left-[136px] p-[32px] rounded-[32px] top-[94px] w-[1276px]" data-node-id="368:4164" data-name="Bundles">
        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="368:4165">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="368:4166" data-name="Title">
            <p className="font-['Tinkoff_Sans:Medium'] leading-[1.1] relative shrink-0 text-[#333] text-[22px] whitespace-nowrap" data-node-id="368:4167">
              Выберите вариант поездки
            </p>
            <p className="font-['Neue_Haas_Unica:Regular'] leading-[1.2] relative shrink-0 text-[#79818c] text-[14px] whitespace-pre" data-node-id="368:4168">{`Москва – ${city}  •  ${dates}  •  3 ночи`}</p>
          </div>
          <button type="button" aria-label="Закрыть выбор" onClick={onClose} className="relative shrink-0 size-[40px]" data-node-id="368:4169" data-name="Close button">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCloseButton} />
          </button>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] h-[669px] items-start overflow-clip pt-[24px] relative shrink-0 w-full" data-node-id="368:4173">
          <div className="bg-white content-stretch flex gap-[26px] h-[188px] items-start p-[24px] relative rounded-[20px] shrink-0 w-full" data-node-id="368:4174" data-name="Trip card">
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="368:4175" data-name="Hotel">
              <div className="content-stretch flex gap-[20px] items-start relative self-stretch shrink-0" data-node-id="368:4176">
                <div className="h-full relative rounded-[12px] shrink-0 w-[232px]" data-node-id="368:4177" data-name="Photo">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgPhoto} />
                </div>
                <div className="absolute h-[6px] left-[97px] top-[122px] w-[38px]" data-node-id="368:4178">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754592} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[288px]" data-node-id="368:4183" data-name="Hotel info">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="368:4184" data-name="Title">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="368:4185" data-name="Name">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[20px] whitespace-nowrap" data-node-id="368:4186">
                      Venera Kazan City Hotel
                    </p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="368:4187" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica_W1G:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="368:4188">
                        4
                      </p>
                      <div className="relative shrink-0 size-[16px]" data-node-id="368:4189" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-node-id="368:4191" data-name="Rating">
                    <div className="bg-[#00a328] content-stretch flex h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="368:4192">
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="368:4193">
                        9,8
                      </p>
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="368:4194">
                      2 027 оценок
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[199px]" data-node-id="368:4195" data-name="Characteristics">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4196">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4197" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4201">
                      Завтрак включен
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4202">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4203" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4205">
                      1 км от офиса
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="368:4206">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4207" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4210">
                      Казань, ул. Московская, 35
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="368:4211" />
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="368:4212">
              <div className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0 w-full" data-node-id="368:4213">
                <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="368:4214">
                  <div className="relative shrink-0 size-[36px]" data-node-id="368:4215">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse5} width="36" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="368:4216" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4217">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4218">
                        07:30
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4219" data-name="Departure">
                        <p className="relative shrink-0 w-full" data-node-id="368:4220">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4221">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4222">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4223">
                        В пути: 1 ч 40 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4224">
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4225">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4226" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4227">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4228">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4229">
                          SVO
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4230">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4231">
                          KZN
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4232">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4233">
                        09:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4234" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="368:4235">
                          Казань
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4236">
                          8 дек, вт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="368:4237">
                  <div className="relative shrink-0 size-[36px]" data-node-id="368:4238">
                    <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse6} width="36" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="368:4239" data-name="Flight info">
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4240">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4241">
                        17:20
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4242" data-name="Departure">
                        <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="368:4243">
                          Казань
                        </p>
                        <p className="relative shrink-0 whitespace-nowrap" data-node-id="368:4244">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4245">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4246">
                        В пути: 1 ч 50 м
                      </p>
                      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4247">
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4248">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                        <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4249" />
                        <div className="relative shrink-0 size-[10px]" data-node-id="368:4250">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4251">
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4252">
                          KZN
                        </p>
                        <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4253">
                          Прямой
                        </p>
                        <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4254">
                          SVO
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4255">
                      <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4256">
                        19:10
                      </p>
                      <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4257" data-name="Arrival">
                        <p className="relative shrink-0 w-full" data-node-id="368:4258">
                          Москва
                        </p>
                        <p className="relative shrink-0 w-full" data-node-id="368:4259">
                          11 дек, пт
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="368:4260" />
            <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-node-id="368:4261" data-name="Price">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="368:4262">
                <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4263">
                  <div className="relative shrink-0 size-[16px]" data-node-id="368:4264" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                  </div>
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4266">
                    1 место
                  </p>
                </div>
                <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4267">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="368:4268">
                    <div className="relative shrink-0 size-[14.4px]" data-node-id="368:4269" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[160px]" data-node-id="368:4271" data-name="Price">
                <button type="button" onClick={()=>onChoose(0)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4272" data-name="Button">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4273">
                    Выбрать
                  </p>
                </button>
              </div>
            </div>
            <div className="absolute content-stretch flex h-[22px] items-center left-[24px] p-[8px] rounded-[100px] top-[-10px]" data-node-id="368:4274" style={{ backgroundImage: "linear-gradient(108.19227814908484deg, rgb(0, 163, 40) 11.089%, rgba(0, 163, 40, 0.63) 97.014%)" }} data-name="Badge">
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="368:4275">
                Оптимальный
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex gap-[26px] h-[208px] items-start p-[24px] relative rounded-[20px] shrink-0 w-full" data-node-id="368:4276" data-name="Trip card">
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="368:4277" data-name="Hotel">
              <div className="content-stretch flex gap-[20px] items-start relative self-stretch shrink-0" data-node-id="368:4278">
                <div className="h-full relative rounded-[12px] shrink-0 w-[232px]" data-node-id="368:4279" data-name="Photo">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgPhoto1} />
                </div>
                <div className="absolute h-[6px] left-[97px] top-[122px] w-[38px]" data-node-id="368:4280">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754592} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[288px]" data-node-id="368:4285" data-name="Hotel info">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="368:4286" data-name="Title">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="368:4287" data-name="Name">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[20px] w-[240px]" data-node-id="368:4288">
                      DION INN Hotel
                    </p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="368:4289" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica_W1G:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="368:4290">
                        4
                      </p>
                      <div className="relative shrink-0 size-[16px]" data-node-id="368:4291" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-node-id="368:4293" data-name="Rating">
                    <div className="bg-[#00a328] content-stretch flex h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="368:4294">
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="368:4295">
                        8,8
                      </p>
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="368:4296">
                      126 оценок
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[199px]" data-node-id="368:4297" data-name="Characteristics">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4298">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4299" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4303">
                      Завтрак включен
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4304">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4305" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4307">
                      100 м от офиса
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="368:4308">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4309" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[0] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4312">
                      <span className="leading-[1.2]">Казань, ул.</span>
                      <span className="leading-[1.2]">{` Алексея Козина, 3`}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="368:4313" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative" data-node-id="368:4314">
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="368:4315">
                <div className="relative shrink-0 size-[36px]" data-node-id="368:4316">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse7} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="368:4317" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4318">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4319">
                      09:40
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4320" data-name="Departure">
                      <p className="relative shrink-0 w-full" data-node-id="368:4321">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4322">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4323">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4324">
                      В пути: 1 ч 40 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4325">
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4326">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4327" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4328">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4329">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4330">
                        SVO
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4331">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4332">
                        KZN
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4333">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4334">
                      11:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4335" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="368:4336">
                        Казань
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4337">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="368:4338">
                <div className="relative shrink-0 size-[36px]" data-node-id="368:4339">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse6} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="368:4340" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4341">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4342">
                      17:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4343" data-name="Departure">
                      <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="368:4344">
                        Казань
                      </p>
                      <p className="relative shrink-0 whitespace-nowrap" data-node-id="368:4345">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4346">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4347">
                      В пути: 1 ч 50 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4348">
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4349">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4350" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4351">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4352">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4353">
                        KZN
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4354">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4355">
                        SVO
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4356">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4357">
                      19:10
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4358" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="368:4359">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4360">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="368:4361" />
            <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-node-id="368:4362" data-name="Price">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="368:4363">
                <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4364">
                  <div className="relative shrink-0 size-[16px]" data-node-id="368:4365" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                  </div>
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4367">
                    5 кг
                  </p>
                </div>
                <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4368">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="368:4369">
                    <div className="relative shrink-0 size-[14.4px]" data-node-id="368:4370" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[160px]" data-node-id="368:4372" data-name="Price">
                <button type="button" onClick={()=>onChoose(1)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4373" data-name="Button">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4374">
                    Выбрать
                  </p>
                </button>
              </div>
            </div>
            <div className="absolute content-stretch flex h-[22px] items-center left-[24px] p-[8px] rounded-[100px] top-[-10px]" data-node-id="368:4375" style={{ backgroundImage: "linear-gradient(109.57142757065466deg, rgb(152, 108, 255) 11.089%, rgba(152, 108, 255, 0.63) 97.014%)" }} data-name="Badge">
              <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="368:4376">
                Близко к офису
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex gap-[26px] h-[188px] items-start p-[24px] relative rounded-[20px] shrink-0 w-full" data-node-id="368:4377" data-name="Trip card">
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="368:4378" data-name="Hotel">
              <div className="content-stretch flex gap-[20px] items-start relative self-stretch shrink-0" data-node-id="368:4379">
                <div className="h-full relative rounded-[12px] shrink-0 w-[232px]" data-node-id="368:4380" data-name="Photo">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgPhoto2} />
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgPhoto3} />
                  </div>
                </div>
                <div className="absolute h-[6px] left-[97px] top-[122px] w-[38px]" data-node-id="368:4381">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754592} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[288px]" data-node-id="368:4386" data-name="Hotel info">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="368:4387" data-name="Title">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="368:4388" data-name="Name">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[20px] w-[240px]" data-node-id="368:4389">
                      Миллениум Панорама
                    </p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="368:4390" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica_W1G:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="368:4391">
                        4
                      </p>
                      <div className="relative shrink-0 size-[16px]" data-node-id="368:4392" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-node-id="368:4394" data-name="Rating">
                    <div className="bg-[#00a328] content-stretch flex h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="368:4395">
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="368:4396">
                        9,5
                      </p>
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="368:4397">
                      326 оценок
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="368:4398" data-name="Characteristics">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4399">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4400" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4404">
                      Завтрак включен
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4405">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4406" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4408">
                      2 км от офиса
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="368:4409">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4410" data-name="carbon:location-filled">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonLocationFilled} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4413">
                      Казань, ул. Фатыха Амирхана, 1И
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="368:4414" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative" data-node-id="368:4415">
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="368:4416">
                <div className="relative shrink-0 size-[36px]" data-node-id="368:4417">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse7} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="368:4418" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4419">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4420">
                      06:40
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4421" data-name="Departure">
                      <p className="relative shrink-0 w-full" data-node-id="368:4422">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4423">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4424">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4425">
                      В пути: 1 ч 40 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4426">
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4427">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4428" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4429">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4430">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4431">
                        SVO
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4432">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4433">
                        KZN
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4434">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4435">
                      08:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4436" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="368:4437">
                        Казань
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4438">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="368:4439">
                <div className="relative shrink-0 size-[36px]" data-node-id="368:4440">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse6} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="368:4441" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4442">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4443">
                      13:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4444" data-name="Departure">
                      <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="368:4445">
                        Казань
                      </p>
                      <p className="relative shrink-0 whitespace-nowrap" data-node-id="368:4446">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4447">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4448">
                      В пути: 1 ч 50 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4449">
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4450">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4451" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4452">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4453">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4454">
                        KZN
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4455">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4456">
                        SVO
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4457">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4458">
                      15:10
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4459" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="368:4460">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4461">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="368:4462" />
            <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-node-id="368:4463" data-name="Price">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="368:4464">
                <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4465">
                  <div className="relative shrink-0 size-[16px]" data-node-id="368:4466" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                  </div>
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4468">
                    5 кг
                  </p>
                </div>
                <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4469">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="368:4470">
                    <div className="relative shrink-0 size-[14.4px]" data-node-id="368:4471" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[160px]" data-node-id="368:4473" data-name="Price">
                <button type="button" onClick={()=>onChoose(2)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4474" data-name="Button">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4475">
                    Выбрать
                  </p>
                </button>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex gap-[26px] h-[188px] items-start p-[24px] relative rounded-[20px] shrink-0 w-full" data-node-id="368:4476" data-name="Trip card">
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0" data-node-id="368:4477" data-name="Hotel">
              <div className="content-stretch flex gap-[20px] items-start relative self-stretch shrink-0" data-node-id="368:4478">
                <div className="h-full relative rounded-[12px] shrink-0 w-[232px]" data-node-id="368:4479" data-name="Photo">
                  <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgPhoto2} />
                    <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgPhoto3} />
                  </div>
                </div>
                <div className="absolute h-[6px] left-[97px] top-[122px] w-[38px]" data-node-id="368:4480">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1948754592} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[288px]" data-node-id="368:4485" data-name="Hotel info">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="368:4486" data-name="Title">
                  <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="368:4487" data-name="Name">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[normal] not-italic relative shrink-0 text-[#333] text-[20px] w-[240px]" data-node-id="368:4488">
                      Миллениум Панорама
                    </p>
                    <div className="bg-[#f2f4f7] content-stretch flex gap-[2px] h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="368:4489" data-name="Stars">
                      <p className="[word-break:break-word] font-['Neue_Haas_Unica_W1G:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[12px] whitespace-nowrap" data-node-id="368:4490">
                        4
                      </p>
                      <div className="relative shrink-0 size-[16px]" data-node-id="368:4491" data-name="Frame">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[8px] h-[20px] items-center relative shrink-0" data-node-id="368:4493" data-name="Rating">
                    <div className="bg-[#00a328] content-stretch flex h-[20px] items-center px-[6px] relative rounded-[100px] shrink-0" data-node-id="368:4494">
                      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Medium'] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="368:4495">
                        9,5
                      </p>
                    </div>
                    <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#79818c] text-[14px] whitespace-nowrap" data-node-id="368:4496">
                      326 оценок
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="368:4497" data-name="Characteristics">
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4498">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4499" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4503">
                      Завтрак включен
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="368:4504">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4505" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4507">
                      2 км от офиса
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="368:4508">
                    <div className="relative shrink-0 size-[20px]" data-node-id="368:4509" data-name="carbon:location-filled">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonLocationFilled} />
                    </div>
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4512">
                      Казань, ул. Фатыха Амирхана, 1И
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="368:4513" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative" data-node-id="368:4514">
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="368:4515">
                <div className="relative shrink-0 size-[36px]" data-node-id="368:4516">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse8} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="368:4517" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4518">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4519">
                      06:40
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4520" data-name="Departure">
                      <p className="relative shrink-0 w-full" data-node-id="368:4521">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4522">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4523">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4524">
                      В пути: 1 ч 40 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4525">
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4526">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4527" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4528">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4529">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4530">
                        SVO
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4531">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4532">
                        KZN
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4533">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4534">
                      08:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4535" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="368:4536">
                        Казань
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4537">
                        8 дек, вт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-node-id="368:4538">
                <div className="relative shrink-0 size-[36px]" data-node-id="368:4539">
                  <img style={{opacity:.9}} alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse9} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-end min-w-px relative" data-node-id="368:4540" data-name="Flight info">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-[60px]" data-node-id="368:4541">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4542">
                      13:20
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-start leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4543" data-name="Departure">
                      <p className="min-w-full relative shrink-0 w-[min-content]" data-node-id="368:4544">
                        Казань
                      </p>
                      <p className="relative shrink-0 whitespace-nowrap" data-node-id="368:4545">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-[52px] items-center min-w-px relative" data-node-id="368:4546">
                    <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#79818c] text-[12px] text-center w-full" data-node-id="368:4547">
                      В пути: 1 ч 50 м
                    </p>
                    <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="368:4548">
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4549">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                      <div className="bg-[#dfdfdf] flex-[1_0_0] h-[2px] min-w-px relative" data-node-id="368:4550" />
                      <div className="relative shrink-0 size-[10px]" data-node-id="368:4551">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.1] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="368:4552">
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4553">
                        KZN
                      </p>
                      <p className="font-['Neue_Haas_Unica:Regular'] relative shrink-0 text-[#79818c] text-[12px] text-center" data-node-id="368:4554">
                        Прямой
                      </p>
                      <p className="font-['Neue_Haas_Unica:Medium'] relative shrink-0 text-[#428bf9] text-[10px]" data-node-id="368:4555">
                        SVO
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-end not-italic relative shrink-0 text-right w-[60px]" data-node-id="368:4556">
                    <p className="font-['Neue_Haas_Unica:Medium'] leading-[normal] relative shrink-0 text-[#333] text-[20px] tracking-[-0.4px] w-full" data-node-id="368:4557">
                      15:10
                    </p>
                    <div className="content-stretch flex flex-col font-['Neue_Haas_Unica:Regular'] items-end leading-[1.1] relative shrink-0 text-[#79818c] text-[12px] w-full" data-node-id="368:4558" data-name="Arrival">
                      <p className="relative shrink-0 w-full" data-node-id="368:4559">
                        Москва
                      </p>
                      <p className="relative shrink-0 w-full" data-node-id="368:4560">
                        11 дек, пт
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#dceaef] h-full relative shrink-0 w-px" data-node-id="368:4561" />
            <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-node-id="368:4562" data-name="Price">
              <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-node-id="368:4563">
                <div className="bg-[#f2f4f7] content-stretch flex gap-[4px] items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4564">
                  <div className="relative shrink-0 size-[16px]" data-node-id="368:4565" data-name="Frame">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame4} />
                  </div>
                  <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#333] text-[14px] whitespace-nowrap" data-node-id="368:4567">
                    5 кг
                  </p>
                </div>
                <div className="bg-[#f2f4f7] content-stretch flex items-center justify-center px-[8px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="368:4568">
                  <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="368:4569">
                    <div className="relative shrink-0 size-[14.4px]" data-node-id="368:4570" data-name="Frame">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame5} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[160px]" data-node-id="368:4572" data-name="Price">
                <button type="button" onClick={()=>onChoose(3)} className="bg-[#f2f4f7] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[16px] shrink-0 w-full" data-node-id="368:4573" data-name="Button">
                  <p className="[word-break:break-word] font-['Neue_Haas_Unica:Regular'] leading-[1.2] not-italic relative shrink-0 text-[#428bf9] text-[16px] whitespace-nowrap" data-node-id="368:4574">
                    Выбрать
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
        <DesignScrollbar target={'[data-node-id="368:4173"]'} style={{left:1258,top:107}} height={661}/>
      </div>
    </div>
  );
}
