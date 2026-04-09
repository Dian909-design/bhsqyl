import svgPaths from "./svg-v4sy7f1h91";
import imgImageMapPlaceholder from "figma:asset/ceec7191357ec0f96e6fe1b2ca35d605542eb485.png";

function Icon() {
  return (
    <div className="h-[24px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.32%_12.49%]" data-name="Vector">
        <div className="absolute inset-[-5%_-5.55%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0068 22.0052">
            <path d={svgPaths.p16a16b40} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-[#61bfad] relative rounded-[16px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#2c3e50] text-[24px] top-[-3.6px] whitespace-nowrap">急救设备查询</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Source_Han_Serif_CN:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#6a7282] text-[14px] top-[-2.53px] whitespace-nowrap">掌握身边救命神器的位置</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[52px] relative shrink-0 w-[154px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading />
        <Paragraph />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[12px] h-[52px] items-center relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Container2 />
    </div>
  );
}

function Text() {
  return (
    <div className="bg-[#e7000b] h-[21.067px] relative rounded-[14px] shrink-0 w-[40px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-[2px] relative rounded-[inherit] size-full">
        <p className="font-['Arimo:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[12px] text-white whitespace-nowrap">全部</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[21.067px] relative rounded-[14px] shrink-0 w-[40.125px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8.533px] py-[2.533px] relative rounded-[inherit] size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] whitespace-nowrap">AED</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[21.067px] relative rounded-[14px] shrink-0 w-[53.067px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8.533px] py-[2.533px] relative rounded-[inherit] size-full">
        <p className="font-['Arimo:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#6a7282] text-[12px] whitespace-nowrap">急救箱</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[21.067px] items-start left-[586.81px] overflow-clip top-[11.47px] w-[149.192px]" data-name="Container">
      <Text />
      <Text1 />
      <Text2 />
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-white h-[44px] left-0 rounded-[20px] top-0 w-[448px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[36px] pr-[12px] py-[4px] relative rounded-[inherit] size-full">
        <p className="font-['Arimo:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">搜索 AED 或急救箱...</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14 14L11.1333 11.1333" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[44px] left-0 top-0 w-[448px]" data-name="Container">
      <TextInput />
      <Icon1 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <Container7 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.32%_12.49%]" data-name="Vector">
        <div className="absolute inset-[-5%_-5.55%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6724 18.3377">
            <path d={svgPaths.pc64a480} id="Vector" stroke="var(--stroke-0, #E7000B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="bg-[#ffe2e2] relative rounded-[16px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] px-[12px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[28px] relative shrink-0 w-[202.542px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] top-[-2.47px] whitespace-nowrap">AED 自动体外除颤器 - A1</p>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[8.53px] size-[12px] top-[4.53px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 6L5.5 7L7.5 5" id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="bg-[#f0fdf4] h-[21.067px] relative rounded-[14px] shrink-0 w-[61.067px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Icon3 />
        <p className="absolute font-['Arimo:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] left-[28.53px] text-[#00a63e] text-[12px] top-px whitespace-nowrap">正常</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#b9f8cf] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[28px] items-center left-0 top-0 w-[271.608px]" data-name="Container">
      <Heading2 />
      <Text3 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p14548f00} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p17781bc0} id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[20px] left-0 top-[32px] w-[271.608px]" data-name="Paragraph">
      <Icon4 />
      <p className="absolute font-['Source_Han_Serif_CN:Regular',sans-serif] leading-[20px] left-[20px] not-italic text-[#6a7282] text-[14px] top-[-2.53px] whitespace-nowrap">{` 社区中心 1楼入口左侧`}</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute content-stretch flex h-[15px] items-start left-0 top-[60px] w-[271.608px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#99a1af] text-[10px]">上次核查: 2026-03-25</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="flex-[1_0_0] h-[75px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container14 />
        <Paragraph1 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[75px] relative shrink-0 w-[331.608px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative size-full">
        <Container12 />
        <Container13 />
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="bg-[#fef2f2] h-[29.067px] relative rounded-[17895700px] shrink-0 w-[94.533px]" data-name="Text">
      <div aria-hidden="true" className="absolute border-[#ffe2e2] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[17895700px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[12.53px] text-[#e7000b] text-[14px] top-[2px] whitespace-nowrap">距离 120m</p>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute left-[10px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p1bd16b80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#e7000b] h-[36px] relative rounded-[16px] shrink-0 w-[72px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon5 />
        <p className="-translate-x-1/2 absolute font-['Arimo:Bold','Noto_Sans_SC:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[48px] text-[14px] text-center text-white top-[5.47px] whitespace-nowrap">{` 导航`}</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[81.067px] relative shrink-0 w-[94.533px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-end relative size-full">
        <Text4 />
        <Button />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[81.067px] relative shrink-0 w-[686.933px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container11 />
        <Container15 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-white h-[130.133px] relative rounded-[20px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="content-stretch flex flex-col items-start pb-[0.533px] pl-[24.533px] pr-[0.533px] pt-[24.533px] relative size-full">
        <Container10 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.34%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 18.3299">
            <path d={svgPaths.p3d870700} id="Vector" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[13.75%] right-[13.75%] top-[29.17%]" data-name="Vector">
        <div className="absolute inset-[-20%_-5.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.167 5.83347">
            <path d={svgPaths.pb51cf80} id="Vector" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-1/2 right-1/2 top-1/2" data-name="Vector">
        <div className="absolute inset-[-10%_-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.66667 10">
            <path d="M0.833333 9.16667V0.833333" id="Vector" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="bg-[#dbeafe] relative rounded-[16px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] px-[12px] relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[28px] relative shrink-0 w-[127.8px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_SC:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] top-[-2.47px] whitespace-nowrap">应急急救箱 - K5</p>
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="absolute left-[8.53px] size-[12px] top-[4.53px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 4V6" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8H6.005" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="bg-[#e63946] h-[21.067px] relative rounded-[14px] shrink-0 w-[61.067px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Icon7 />
        <p className="absolute font-['Arimo:Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16px] left-[28.53px] text-[12px] text-white top-px whitespace-nowrap">缺货</p>
      </div>
      <div aria-hidden="true" className="absolute border-[0.533px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[28px] items-center left-0 top-0 w-[196.867px]" data-name="Container">
      <Heading3 />
      <Text5 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p14548f00} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p17781bc0} id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[20px] left-0 top-[32px] w-[196.867px]" data-name="Paragraph">
      <Icon8 />
      <p className="absolute font-['Source_Han_Serif_CN:Regular',sans-serif] leading-[20px] left-[20px] not-italic text-[#6a7282] text-[14px] top-[-2.53px] whitespace-nowrap">{` 碧湖公园 中心保安亭`}</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute content-stretch flex h-[15px] items-start left-0 top-[60px] w-[196.867px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#99a1af] text-[10px]">上次核查: 2026-03-28</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[75px] relative shrink-0 w-[196.867px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container21 />
        <Paragraph3 />
        <Paragraph4 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[75px] relative shrink-0 w-[256.867px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative size-full">
        <Container19 />
        <Container20 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="bg-[#fef2f2] h-[29.067px] relative rounded-[17895700px] shrink-0 w-[94.533px]" data-name="Text">
      <div aria-hidden="true" className="absolute border-[#ffe2e2] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[17895700px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[12.53px] text-[#e7000b] text-[14px] top-[2px] whitespace-nowrap">距离 350m</p>
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="absolute left-[10px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p1bd16b80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#e7000b] h-[36px] relative rounded-[16px] shrink-0 w-[72px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon9 />
        <p className="-translate-x-1/2 absolute font-['Arimo:Bold','Noto_Sans_SC:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[48px] text-[14px] text-center text-white top-[5.47px] whitespace-nowrap">{` 导航`}</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[81.067px] relative shrink-0 w-[94.533px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-end relative size-full">
        <Text6 />
        <Button1 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[81.067px] relative shrink-0 w-[686.933px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container18 />
        <Container22 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-white h-[130.133px] relative rounded-[20px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="content-stretch flex flex-col items-start pb-[0.533px] pl-[24.533px] pr-[0.533px] pt-[24.533px] relative size-full">
        <Container17 />
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.32%_12.49%]" data-name="Vector">
        <div className="absolute inset-[-5%_-5.55%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6724 18.3377">
            <path d={svgPaths.pc64a480} id="Vector" stroke="var(--stroke-0, #E7000B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-[#ffe2e2] relative rounded-[16px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] px-[12px] relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[28px] relative shrink-0 w-[203.258px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] top-[-2.47px] whitespace-nowrap">AED 自动体外除颤器 - B2</p>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="absolute left-[8.53px] size-[12px] top-[4.53px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 6L5.5 7L7.5 5" id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="bg-[#f0fdf4] h-[21.067px] relative rounded-[14px] shrink-0 w-[61.067px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Icon11 />
        <p className="absolute font-['Arimo:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] left-[28.53px] text-[#00a63e] text-[12px] top-px whitespace-nowrap">正常</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#b9f8cf] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[28px] items-center left-0 top-0 w-[272.325px]" data-name="Container">
      <Heading4 />
      <Text7 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p14548f00} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p17781bc0} id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[20px] left-0 top-[32px] w-[272.325px]" data-name="Paragraph">
      <Icon12 />
      <p className="absolute font-['Source_Han_Serif_CN:Regular',sans-serif] leading-[20px] left-[20px] not-italic text-[#6a7282] text-[14px] top-[-2.53px] whitespace-nowrap">{` 碧湖小学 西门值班室`}</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute content-stretch flex h-[15px] items-start left-0 top-[60px] w-[272.325px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#99a1af] text-[10px]">上次核查: 2026-03-20</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="flex-[1_0_0] h-[75px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container28 />
        <Paragraph5 />
        <Paragraph6 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[75px] relative shrink-0 w-[332.325px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative size-full">
        <Container26 />
        <Container27 />
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="bg-[#fef2f2] h-[29.067px] relative rounded-[17895700px] shrink-0 w-[94.533px]" data-name="Text">
      <div aria-hidden="true" className="absolute border-[#ffe2e2] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[17895700px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[12.53px] text-[#e7000b] text-[14px] top-[2px] whitespace-nowrap">距离 600m</p>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="absolute left-[10px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p1bd16b80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#e7000b] h-[36px] relative rounded-[16px] shrink-0 w-[72px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon13 />
        <p className="-translate-x-1/2 absolute font-['Arimo:Bold','Noto_Sans_SC:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[48px] text-[14px] text-center text-white top-[5.47px] whitespace-nowrap">{` 导航`}</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[81.067px] relative shrink-0 w-[94.533px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-end relative size-full">
        <Text8 />
        <Button2 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[81.067px] relative shrink-0 w-[686.933px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container25 />
        <Container29 />
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-white h-[130.133px] relative rounded-[20px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="content-stretch flex flex-col items-start pb-[0.533px] pl-[24.533px] pr-[0.533px] pt-[24.533px] relative size-full">
        <Container24 />
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.32%_12.49%]" data-name="Vector">
        <div className="absolute inset-[-5%_-5.55%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6724 18.3377">
            <path d={svgPaths.pc64a480} id="Vector" stroke="var(--stroke-0, #E7000B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="bg-[#ffe2e2] relative rounded-[16px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] px-[12px] relative size-full">
        <Icon14 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[28px] relative shrink-0 w-[202.808px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] top-[-2.47px] whitespace-nowrap">AED 自动体外除颤器 - C1</p>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="absolute left-[8.53px] size-[12px] top-[4.53px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 6L5.5 7L7.5 5" id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="bg-[#f0fdf4] h-[21.067px] relative rounded-[14px] shrink-0 w-[61.067px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Icon15 />
        <p className="absolute font-['Arimo:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[16px] left-[28.53px] text-[#00a63e] text-[12px] top-px whitespace-nowrap">正常</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#b9f8cf] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[28px] items-center left-0 top-0 w-[271.875px]" data-name="Container">
      <Heading5 />
      <Text9 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="absolute left-0 size-[16px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p14548f00} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p17781bc0} id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="absolute h-[20px] left-0 top-[32px] w-[271.875px]" data-name="Paragraph">
      <Icon16 />
      <p className="absolute font-['Source_Han_Serif_CN:Regular',sans-serif] leading-[20px] left-[20px] not-italic text-[#6a7282] text-[14px] top-[-2.53px] whitespace-nowrap">{` 碧湖大道 5号写字楼大厅`}</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="absolute content-stretch flex h-[15px] items-start left-0 top-[60px] w-[271.875px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[15px] min-h-px min-w-px not-italic relative text-[#99a1af] text-[10px]">上次核查: 2026-03-22</p>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[75px] relative shrink-0 w-[271.875px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container35 />
        <Paragraph7 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[75px] relative shrink-0 w-[331.875px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative size-full">
        <Container33 />
        <Container34 />
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="bg-[#fef2f2] h-[29.067px] relative rounded-[17895700px] shrink-0 w-[94.533px]" data-name="Text">
      <div aria-hidden="true" className="absolute border-[#ffe2e2] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[17895700px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[12.53px] text-[#e7000b] text-[14px] top-[2px] whitespace-nowrap">距离 850m</p>
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="absolute left-[10px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p1bd16b80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#e7000b] h-[36px] relative rounded-[16px] shrink-0 w-[72px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon17 />
        <p className="-translate-x-1/2 absolute font-['Arimo:Bold','Noto_Sans_SC:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[48px] text-[14px] text-center text-white top-[5.47px] whitespace-nowrap">{` 导航`}</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[81.067px] relative shrink-0 w-[94.533px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-end relative size-full">
        <Text10 />
        <Button3 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[81.067px] relative shrink-0 w-[686.933px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container32 />
        <Container36 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="bg-white h-[130.133px] relative rounded-[20px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="content-stretch flex flex-col items-start pb-[0.533px] pl-[24.533px] pr-[0.533px] pt-[24.533px] relative size-full">
        <Container31 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[568.533px] items-start relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container16 />
      <Container23 />
      <Container30 />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[620.533px] items-start left-0 top-0 w-[736px]" data-name="Container">
      <Container5 />
      <Container8 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="absolute left-0 size-[20px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2ac2f400} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p35ba4680} id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Heading6() {
  return (
    <div className="absolute h-[28px] left-[24px] top-[24px] w-[688px]" data-name="Heading 4">
      <Icon18 />
      <p className="absolute font-['Arimo:Regular','Noto_Sans_SC:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[28px] left-[28px] text-[18px] text-white top-[-2.47px] whitespace-nowrap">{` 设备地图分布`}</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute content-stretch flex h-[24px] items-start left-[24px] top-[58px] w-[688px]" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Source_Han_Serif_CN:Regular',sans-serif] leading-[24px] min-h-px min-w-px not-italic relative text-[#90a1b9] text-[16px]">碧湖新城社区(中心区)</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute bg-[#0f172b] h-[106px] left-0 top-0 w-[736px]" data-name="Container">
      <Heading6 />
      <Paragraph9 />
    </div>
  );
}

function ImageMapPlaceholder() {
  return (
    <div className="absolute h-[288px] left-0 opacity-80 top-0 w-[736px]" data-name="Image (Map Placeholder)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageMapPlaceholder} />
    </div>
  );
}

function Icon19() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.32%_12.49%]" data-name="Vector">
        <div className="absolute inset-[-5%_-5.55%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3379 14.6701">
            <path d={svgPaths.p8553a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute bg-[#e7000b] content-stretch flex flex-col items-start left-[245.33px] opacity-96 pt-[6px] px-[6px] rounded-[17895700px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-[28px] top-[72px]" data-name="Container">
      <Icon19 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.34%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 14.6639">
            <path d={svgPaths.p1b770500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[13.75%] right-[13.75%] top-[29.17%]" data-name="Vector">
        <div className="absolute inset-[-20%_-5.75%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9336 4.66678">
            <path d={svgPaths.p12057100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-1/2 right-1/2 top-1/2" data-name="Vector">
        <div className="absolute inset-[-10%_-0.67px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.33333 8">
            <path d="M0.666667 7.33333V0.666667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="absolute bg-[#155dfc] content-stretch flex flex-col items-start left-[368px] pt-[6px] px-[6px] rounded-[17895700px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-[28px] top-[144px]" data-name="Container">
      <Icon20 />
    </div>
  );
}

function Icon21() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.32%_12.49%]" data-name="Vector">
        <div className="absolute inset-[-5%_-5.55%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3379 14.6701">
            <path d={svgPaths.p8553a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute bg-[#e7000b] content-stretch flex flex-col items-start left-[524px] pt-[6px] px-[6px] rounded-[17895700px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-[28px] top-[188px]" data-name="Container">
      <Icon21 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="absolute left-[12.53px] size-[12px] top-[6.53px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p1680cd00} id="Vector" stroke="var(--stroke-0, #E7000B)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Container45() {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] h-[25.067px] relative rounded-[17895700px] shrink-0 w-[179.967px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[17895700px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon22 />
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[16px] left-[32.53px] text-[#2c3e50] text-[12px] top-[3px] whitespace-nowrap">您的位置附近有 2 台 AED</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute content-stretch flex h-[25.067px] items-center justify-between left-[16px] pr-[524.033px] top-[246.93px] w-[704px]" data-name="Container">
      <Container45 />
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute bg-[#e2e8f0] h-[288px] left-0 top-[130px] w-[736px]" data-name="Container">
      <ImageMapPlaceholder />
      <Container41 />
      <Container42 />
      <Container43 />
      <Container44 />
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-white h-[418px] overflow-clip relative rounded-[20px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Container">
      <Container39 />
      <Container40 />
    </div>
  );
}

function Icon23() {
  return (
    <div className="absolute left-0 size-[20px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p14d24500} id="Vector" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p50c2780} id="Vector_2" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 14.1667H10.0083" id="Vector_3" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Heading7() {
  return (
    <div className="absolute h-[28px] left-[24px] top-[24px] w-[686.933px]" data-name="Heading 4">
      <Icon23 />
      <p className="absolute font-['Arimo:Regular','Noto_Sans_SC:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[28px] left-[28px] text-[#c10007] text-[18px] top-[-2.47px] whitespace-nowrap">{` 为什么需要 AED？`}</p>
    </div>
  );
}

function Container47() {
  return (
    <div className="h-[58px] relative shrink-0 w-[734.933px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading7 />
      </div>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="absolute h-[19.5px] left-[24px] top-0 w-[686.933px]" data-name="Paragraph">
      <p className="absolute font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[19.5px] left-0 not-italic text-[#9f0712] text-[12px] top-[-1.93px] whitespace-nowrap">当发生心脏骤停时，除颤每延迟一分钟，存活率下降约 7%-10%。及时使用 AED 并配合 CPR，存活率可提高至 90% 以上。</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[83.5px] relative shrink-0 w-[734.933px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph10 />
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="bg-[#fef2f2] content-stretch flex flex-col gap-[24px] h-[166.567px] items-start p-[0.533px] relative rounded-[20px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#ffe2e2] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Container47 />
      <Container48 />
    </div>
  );
}

function Icon24() {
  return (
    <div className="absolute left-0 size-[20px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p10260e00} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Heading8() {
  return (
    <div className="absolute h-[28px] left-[24px] top-[24px] w-[686.933px]" data-name="Heading 4">
      <Icon24 />
      <p className="absolute font-['Arimo:Regular','Noto_Sans_SC:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[28px] left-[28px] text-[#2c3e50] text-[18px] top-[-2.47px] whitespace-nowrap">{` 设备异常反馈`}</p>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[58px] relative shrink-0 w-[734.933px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading8 />
      </div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Source_Han_Serif_CN:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-1.53px] whitespace-nowrap">如果您发现设备损坏、缺货或无法使用，请及时联系物业。</p>
    </div>
  );
}

function Icon25() {
  return (
    <div className="absolute left-[289.47px] size-[16px] top-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p37f49070} id="Vector" stroke="var(--stroke-0, #2C3E50)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 5.33333V8" id="Vector_2" stroke="var(--stroke-0, #2C3E50)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 10.6667H8.00667" id="Vector_3" stroke="var(--stroke-0, #2C3E50)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#f5f5f5] h-[44px] relative rounded-[14px] shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Icon25 />
      <p className="-translate-x-1/2 absolute font-['Arimo:Bold','Noto_Sans_SC:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-[355.47px] text-[#2c3e50] text-[14px] text-center top-[9.47px] whitespace-nowrap">{` 报告设备故障`}</p>
    </div>
  );
}

function Container51() {
  return (
    <div className="h-[100px] relative shrink-0 w-[734.933px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start px-[24px] relative size-full">
        <Paragraph11 />
        <Button4 />
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] h-[183.067px] items-start p-[0.533px] relative rounded-[20px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <Container50 />
      <Container51 />
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] h-[815.633px] items-start left-0 top-[652.53px] w-[736px]" data-name="Container">
      <Container38 />
      <Container46 />
      <Container49 />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[1468.167px] relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Container37 />
    </div>
  );
}

function MainContent() {
  return (
    <div className="absolute bg-[#f8fafc] content-stretch flex flex-col gap-[32px] h-[1616.167px] items-start left-[105px] pt-[32px] px-[16px] top-[155px] w-[768px]" data-name="Main Content">
      <Container />
      <Container3 />
    </div>
  );
}

function Icon26() {
  return (
    <div className="h-[24px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%_16.67%_8.32%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-5%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 22.0034">
            <path d={svgPaths.p27979bf0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-1/2 right-1/2 top-[33.33%]" data-name="Vector">
        <div className="absolute inset-[-25%_-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 6">
            <path d="M1 1V5" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[33.33%] left-1/2 right-[49.96%] top-[66.67%]" data-name="Vector">
        <div className="absolute inset-[-1px_-9999.77%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.01 2">
            <path d="M1 1H1.01" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="bg-[#e7000b] relative rounded-[10px] shrink-0 size-[36px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[6px] px-[6px] relative size-full">
        <Icon26 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-[240px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative w-full">
        <p className="font-['Arimo:Bold','Noto_Sans_JP:Bold','Noto_Sans_SC:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#c10007] text-[20px] whitespace-nowrap">碧湖社区紧急医疗服务平台</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex gap-[8px] h-[36px] items-center relative shrink-0 w-[284px]" data-name="Link">
      <Container53 />
      <Heading1 />
    </div>
  );
}

function Icon27() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-5%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 18.3331">
            <path d={svgPaths.p39c85e80} id="Vector" stroke="var(--stroke-0, #2C7DA0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 6.66667">
            <path d={svgPaths.p2314a170} id="Vector" stroke="var(--stroke-0, #2C7DA0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="bg-[#eff6ff] relative rounded-[10px] shrink-0 size-[36px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon27 />
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[20px] relative shrink-0 w-[134.267px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold','Noto_Sans_JP:Bold',sans-serif] font-bold leading-[20px] left-0 text-[#0a0a0a] text-[14px] top-[-2.53px] whitespace-nowrap">碧湖新城社区·1号门</p>
      </div>
    </div>
  );
}

function Icon28() {
  return (
    <div className="h-[12px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-1/2 left-[12.5%] right-[12.5%] top-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-11.11%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 5.5">
            <path d={svgPaths.p1fa43100} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.5%_12.5%_66.67%_66.67%]" data-name="Vector">
        <div className="absolute inset-[-20%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 3.5">
            <path d="M3 0.5V3H0.5" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[12.5%] left-[12.5%] right-[12.5%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-11.11%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 5.5">
            <path d={svgPaths.p63db900} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[66.67%_66.67%_12.5%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-20%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.5 3.5">
            <path d="M3 0.5H0.5V3" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon28 />
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="absolute content-stretch flex gap-[4px] h-[20px] items-center left-0 top-0 w-[150.267px]" data-name="Container">
      <Text11 />
      <Button5 />
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute content-stretch flex h-[15px] items-start left-0 top-[20px] w-[150.267px]" data-name="Text">
      <p className="flex-[1_0_0] font-['Arimo:Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[15px] min-h-px min-w-px relative text-[#99a1af] text-[10px]">自动定位中</p>
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[35px] relative shrink-0 w-[150.267px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container57 />
        <Text12 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex gap-[8px] h-[36px] items-center relative shrink-0 w-[194.267px]" data-name="Container">
      <Container55 />
      <Container56 />
    </div>
  );
}

function Container52() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[109px] items-start left-[96px] pt-[12px] px-[24px] top-0 w-[308px]" data-name="Container">
      <Link />
      <Container54 />
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute border-[#61bfad] border-b-[1.6px] border-solid h-[45.6px] left-0 top-0 w-[36px]" data-name="Link">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-[4px] not-italic text-[#61bfad] text-[14px] top-[9.47px] whitespace-nowrap">首页</p>
    </div>
  );
}

function ListItem() {
  return (
    <div className="h-[45.6px] relative shrink-0 w-[36px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Link1 />
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute border-[rgba(0,0,0,0)] border-b-[1.6px] border-solid h-[45.6px] left-0 top-0 w-[64px]" data-name="Link">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-[4px] not-italic text-[#64748b] text-[14px] top-[9.47px] whitespace-nowrap">紧急急救</p>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="h-[45.6px] relative shrink-0 w-[64px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Link2 />
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="absolute border-[rgba(0,0,0,0)] border-b-[1.6px] border-solid h-[45.6px] left-0 top-0 w-[64px]" data-name="Link">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-[4px] not-italic text-[#64748b] text-[14px] top-[9.47px] whitespace-nowrap">医疗服务</p>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="h-[45.6px] relative shrink-0 w-[64px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Link3 />
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="absolute border-[rgba(0,0,0,0)] border-b-[1.6px] border-solid h-[45.6px] left-0 top-0 w-[64px]" data-name="Link">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-[4px] not-italic text-[#64748b] text-[14px] top-[9.47px] whitespace-nowrap">急救知识</p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="h-[45.6px] relative shrink-0 w-[64px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Link4 />
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="absolute border-[rgba(0,0,0,0)] border-b-[1.6px] border-solid h-[45.6px] left-0 top-0 w-[64px]" data-name="Link">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-[4px] not-italic text-[#64748b] text-[14px] top-[9.47px] whitespace-nowrap">紧急上报</p>
    </div>
  );
}

function ListItem4() {
  return (
    <div className="h-[45.6px] relative shrink-0 w-[64px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Link5 />
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="absolute border-[rgba(0,0,0,0)] border-b-[1.6px] border-solid h-[45.6px] left-0 top-0 w-[64px]" data-name="Link">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-[4px] not-italic text-[#64748b] text-[14px] top-[9.47px] whitespace-nowrap">个人中心</p>
    </div>
  );
}

function ListItem5() {
  return (
    <div className="h-[45.6px] relative shrink-0 w-[64px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Link6 />
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="h-[45.6px] relative shrink-0 w-full" data-name="List">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[40px] items-start justify-center px-[82px] relative size-full">
          <ListItem />
          <ListItem1 />
          <ListItem2 />
          <ListItem3 />
          <ListItem4 />
          <ListItem5 />
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[46.133px] items-start left-0 pt-[0.533px] px-[129.6px] top-[109px] w-[979.2px]" data-name="Navigation">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-solid border-t-[0.533px] inset-0 pointer-events-none" />
      <List />
    </div>
  );
}

function Icon29() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p2608e480} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p37796bbe} id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1309acc0} id="Vector_3" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p9cdbbc0} id="Vector_4" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1fe21c00} id="Vector_5" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Header1() {
  return (
    <div className="h-[20px] relative shrink-0 w-[56px]" data-name="Header">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-[28px] not-italic text-[#64748b] text-[14px] text-center top-[-2.53px] whitespace-nowrap">老年模式</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-[#f5f5f5] content-stretch flex gap-[8px] h-[36px] items-center justify-center left-[645px] px-[10.533px] py-[0.533px] rounded-[17895700px] top-[60px] w-[101.067px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[17895700px]" />
      <Icon29 />
      <Header1 />
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-[#61bfad] h-[36px] left-[758.07px] rounded-[17895700px] top-[60px] w-[98.1px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['思源黑体:Bold',sans-serif] leading-[16px] left-[49.5px] not-italic text-[12px] text-center text-white top-[8.47px] whitespace-nowrap">登录 / 注册</p>
    </div>
  );
}

function Input() {
  return (
    <div className="absolute bg-[rgba(241,245,249,0.3)] h-[36px] left-[534px] rounded-[17895700px] top-[12px] w-[256px]" data-name="Input">
      <div className="content-stretch flex items-center overflow-clip pl-[36px] pr-[12px] py-[4px] relative rounded-[inherit] size-full">
        <p className="font-['思源黑体:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#64748b] text-[14px] whitespace-nowrap">搜索内容...</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[17895700px]" />
    </div>
  );
}

function Icon30() {
  return (
    <div className="absolute left-[546px] size-[16px] top-[22px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, #9CA3AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14 14L11.1333 11.1333" id="Vector_2" stroke="var(--stroke-0, #9CA3AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute bg-[#61bfad] content-stretch flex h-[36px] items-center justify-center left-[800px] px-[16px] rounded-[17895700px] top-[12px] w-[56px]" data-name="Button">
      <p className="font-['思源黑体:Bold',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">搜索</p>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute bg-white border-[#e2e8f0] border-b-[0.533px] border-solid h-[155px] left-px shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] top-0 w-[979px]" data-name="Header">
      <Container52 />
      <Navigation />
      <Button6 />
      <Button7 />
      <Input />
      <Icon30 />
      <Button8 />
    </div>
  );
}

function Icon31() {
  return (
    <div className="absolute left-0 size-[24px] top-[2px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.pace200} id="Vector" stroke="var(--stroke-0, #61BFAD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 16V12" id="Vector_2" stroke="var(--stroke-0, #61BFAD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M12 8H12.01" id="Vector_3" stroke="var(--stroke-0, #61BFAD)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Equipment() {
  return (
    <div className="absolute h-[28px] left-[32.53px] top-[32.53px] w-[882.133px]" data-name="Equipment">
      <Icon31 />
      <p className="absolute font-['思源黑体:Black',sans-serif] leading-[28px] left-[32px] not-italic text-[#61bfad] text-[20px] top-[-4.07px] whitespace-nowrap">{` AED 使用指引`}</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 size-[32px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#dbeafe] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.533px] relative size-full">
        <p className="font-['思源黑体:Black',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#61bfad] text-[16px] whitespace-nowrap">1</p>
      </div>
    </div>
  );
}

function Heading9() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[834.133px]" data-name="Heading 4">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-0 not-italic text-[#2c3e50] text-[14px] top-[-2.53px] whitespace-nowrap">确认意识</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="absolute h-[19.5px] left-0 top-[20px] w-[834.133px]" data-name="Paragraph">
      <p className="absolute font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[19.5px] left-0 not-italic text-[12px] text-[rgba(20,71,230,0.6)] top-[-1.93px] whitespace-nowrap">轻拍双肩，大声呼唤</p>
    </div>
  );
}

function Container61() {
  return (
    <div className="flex-[834.133_0_0] h-[39.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading9 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex gap-[16px] h-[39.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Container60 />
      <Container61 />
    </div>
  );
}

function Container63() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 size-[32px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#dbeafe] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.533px] relative size-full">
        <p className="font-['思源黑体:Black',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#61bfad] text-[16px] whitespace-nowrap">2</p>
      </div>
    </div>
  );
}

function Heading10() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[834.133px]" data-name="Heading 4">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-0 not-italic text-[#2c3e50] text-[14px] top-[-2.53px] whitespace-nowrap">开启AED</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="absolute h-[19.5px] left-0 top-[20px] w-[834.133px]" data-name="Paragraph">
      <p className="absolute font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[19.5px] left-0 not-italic text-[12px] text-[rgba(20,71,230,0.6)] top-[-1.93px] whitespace-nowrap">按下电源键，跟随语音提示</p>
    </div>
  );
}

function Container64() {
  return (
    <div className="flex-[834.133_0_0] h-[39.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading10 />
        <Paragraph13 />
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex gap-[16px] h-[39.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Container63 />
      <Container64 />
    </div>
  );
}

function Container66() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 size-[32px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#dbeafe] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.533px] relative size-full">
        <p className="font-['思源黑体:Black',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#61bfad] text-[16px] whitespace-nowrap">3</p>
      </div>
    </div>
  );
}

function Heading11() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[834.133px]" data-name="Heading 4">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-0 not-italic text-[#2c3e50] text-[14px] top-[-2.53px] whitespace-nowrap">贴电极片</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="absolute h-[19.5px] left-0 top-[20px] w-[834.133px]" data-name="Paragraph">
      <p className="absolute font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[19.5px] left-0 not-italic text-[12px] text-[rgba(20,71,230,0.6)] top-[-1.93px] whitespace-nowrap">根据图示贴在患者胸部</p>
    </div>
  );
}

function Container67() {
  return (
    <div className="flex-[834.133_0_0] h-[39.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading11 />
        <Paragraph14 />
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex gap-[16px] h-[39.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Container66 />
      <Container67 />
    </div>
  );
}

function Container69() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 size-[32px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#dbeafe] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.533px] relative size-full">
        <p className="font-['思源黑体:Black',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#61bfad] text-[16px] whitespace-nowrap">4</p>
      </div>
    </div>
  );
}

function Heading12() {
  return (
    <div className="absolute h-[20px] left-0 top-0 w-[834.133px]" data-name="Heading 4">
      <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[20px] left-0 not-italic text-[#2c3e50] text-[14px] top-[-2.53px] whitespace-nowrap">分析心律</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="absolute h-[19.5px] left-0 top-[20px] w-[834.133px]" data-name="Paragraph">
      <p className="absolute font-['Source_Han_Serif_CN:Medium',sans-serif] leading-[19.5px] left-0 not-italic text-[12px] text-[rgba(20,71,230,0.6)] top-[-1.93px] whitespace-nowrap">不要接触患者，点击放电按钮</p>
    </div>
  );
}

function Container70() {
  return (
    <div className="flex-[834.133_0_0] h-[39.5px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading12 />
        <Paragraph15 />
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex gap-[16px] h-[39.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Container69 />
      <Container70 />
    </div>
  );
}

function Equipment1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] h-[230px] items-start left-[32.53px] top-[100.53px] w-[882.133px]" data-name="Equipment">
      <Container59 />
      <Container62 />
      <Container65 />
      <Container68 />
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute bg-[#61bfad] content-stretch flex h-[56px] items-center justify-center left-[33px] px-[16px] py-[8px] rounded-[16px] shadow-[0px_10px_15px_0px_rgba(97,191,173,0.2),0px_4px_6px_0px_rgba(97,191,173,0.2)] top-[395px] w-[704px]" data-name="Button">
      <p className="font-['思源黑体:Black',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">观看详细教学视频</p>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-[rgba(239,246,255,0.5)] h-[483.067px] relative rounded-[32px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#dbeafe] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[32px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <Equipment />
      <Equipment1 />
      <Button9 />
    </div>
  );
}

function Icon32() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="Icon">
          <path d={svgPaths.p1f337080} id="Vector" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          <path d="M18 24L22 28L30 20" id="Vector_2" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Equipment2() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-[345px] px-[16px] rounded-[24px] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] size-[80px] top-[31.93px]" data-name="Equipment">
      <Icon32 />
    </div>
  );
}

function Equipment3() {
  return (
    <div className="absolute h-[28px] left-[325px] top-[152.33px] w-[120px]" data-name="Equipment">
      <p className="-translate-x-1/2 absolute font-['思源黑体:Black',sans-serif] leading-[28px] left-[60px] not-italic text-[#007a55] text-[20px] text-center top-[-4.07px] whitespace-nowrap">设备实时状态</p>
    </div>
  );
}

function Equipment4() {
  return (
    <div className="absolute h-[19.5px] left-[168px] top-[220.33px] w-[432.842px]" data-name="Equipment">
      <p className="-translate-x-1/2 absolute font-['Source_Han_Serif_CN:Bold',sans-serif] leading-[19.5px] left-[216px] not-italic text-[12px] text-[rgba(0,153,102,0.6)] text-center top-[-1.93px] tracking-[1.2px] uppercase whitespace-nowrap">碧湖社区所有 15 台 AED 设备均通过本日例行巡检，处于正常可用状态。</p>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-[rgba(236,253,245,0.3)] h-[272.567px] relative rounded-[32px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#d0fae5] border-[0.533px] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <Equipment2 />
      <Equipment3 />
      <Equipment4 />
    </div>
  );
}

function Container58() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] h-[780px] items-start left-[105px] top-[1793px] w-[768px]" data-name="Container">
      <Card />
      <Card1 />
    </div>
  );
}

function Root() {
  return (
    <div className="absolute h-[3187px] left-0 top-0 w-[979px]" data-name="Root">
      <MainContent />
      <Header />
      <Container58 />
    </div>
  );
}

function Icon33() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p13bade00} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M16 10.6667V16" id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M16 21.3333H16.0133" id="Vector_3" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Heading13() {
  return (
    <div className="h-[28px] relative shrink-0 w-[240px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['思源黑体:Bold',sans-serif] leading-[28px] left-0 not-italic text-[20px] text-white top-[-4.07px] whitespace-nowrap">碧湖社区紧急医疗服务平台</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon33 />
      <Heading13 />
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[45.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular','Noto_Sans_SC:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal leading-[22.75px] left-0 text-[#99a1af] text-[14px] top-[-1.93px] w-[351px]">为碧湖新城的居民、志愿者及物业人员提供一站式紧急医疗信息与服务。</p>
    </div>
  );
}

function Icon34() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[8.33%] left-[29.17%] right-1/4 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%_-9.09%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.8333 18.3333">
            <path d={svgPaths.p239a0900} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon34 />
      </div>
    </div>
  );
}

function Icon35() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[16.63%_8.33%_12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-5.88%_-5%_-5.91%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3335 15.8436">
            <path d={svgPaths.p1375100} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon35 />
      </div>
    </div>
  );
}

function Icon36() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
            <path d={svgPaths.p1aaf0300} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[33.15%_33.15%_33.51%_33.51%]" data-name="Vector">
        <div className="absolute inset-[-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33334 8.33334">
            <path d={svgPaths.p3d919e80} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[27.08%_27.04%_72.92%_72.92%]" data-name="Vector">
        <div className="absolute inset-[-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.675 1.66667">
            <path d="M0.833333 0.833333H0.841667" id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon36 />
      </div>
    </div>
  );
}

function Icon37() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[20.56%_8.23%]" data-name="Vector">
        <div className="absolute inset-[-7.08%_-4.99%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3732 13.4441">
            <path d={svgPaths.p30409280} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%_37.5%_37.5%_41.67%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-20%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.83333 6.66667">
            <path d={svgPaths.p2d416900} id="Vector" stroke="var(--stroke-0, #D1D5DC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Link10() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon37 />
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex gap-[16px] h-[28px] items-center relative shrink-0 w-full" data-name="Container">
      <Link7 />
      <Link8 />
      <Link9 />
      <Link10 />
    </div>
  );
}

function Container73() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[176px] items-start left-0 top-0 w-[360px]" data-name="Container">
      <Container74 />
      <Paragraph16 />
      <Container75 />
    </div>
  );
}

function Heading14() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['思源黑体:Semi_Bold',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-white top-[-2.47px] whitespace-nowrap">快捷链接</p>
    </div>
  );
}

function ListItem6() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">首页</p>
    </div>
  );
}

function ListItem7() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">紧急急救</p>
    </div>
  );
}

function ListItem8() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">急救知识</p>
    </div>
  );
}

function ListItem9() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">医疗服务</p>
    </div>
  );
}

function ListItem10() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">紧急上报</p>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[132px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem6 />
      <ListItem7 />
      <ListItem8 />
      <ListItem9 />
      <ListItem10 />
    </div>
  );
}

function Container76() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[176px] items-start left-[408px] top-0 w-[360px]" data-name="Container">
      <Heading14 />
      <List1 />
    </div>
  );
}

function Heading15() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['思源黑体:Semi_Bold',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-white top-[-2.47px] whitespace-nowrap">常见问题</p>
    </div>
  );
}

function ListItem11() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">如何进行一键呼救？</p>
    </div>
  );
}

function ListItem12() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">怎样查找最近的AED？</p>
    </div>
  );
}

function ListItem13() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">隐私政策</p>
    </div>
  );
}

function ListItem14() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">服务条款</p>
    </div>
  );
}

function ListItem15() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="List Item">
      <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">意见反馈</p>
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[132px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem11 />
      <ListItem12 />
      <ListItem13 />
      <ListItem14 />
      <ListItem15 />
    </div>
  );
}

function Container77() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[197.067px] items-start left-0 top-[224px] w-[360px]" data-name="Container">
      <Heading15 />
      <List2 />
    </div>
  );
}

function Heading16() {
  return (
    <div className="absolute h-[28px] left-0 top-0 w-[360px]" data-name="Heading 3">
      <p className="absolute font-['思源黑体:Semi_Bold',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-white top-[-2.47px] whitespace-nowrap">联系我们</p>
    </div>
  );
}

function Icon38() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_54_20436)" id="Icon">
          <path d={svgPaths.p2a44c680} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_54_20436">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[20px] relative shrink-0 w-[215.1px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">0571-8888-8888 (24小时急救热线)</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex gap-[12px] h-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon38 />
      <Text13 />
    </div>
  );
}

function Icon39() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p1bb15080} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[20px] relative shrink-0 w-[252px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['思源黑体:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[-2.53px] whitespace-nowrap">浙江省杭州市碧湖新城社区卫生服务中心</p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex gap-[12px] h-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon39 />
      <Text14 />
    </div>
  );
}

function Container79() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] h-[52px] items-start left-0 top-[44px] w-[360px]" data-name="Container">
      <Container80 />
      <Container81 />
    </div>
  );
}

function Icon40() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p280a4300} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 6.66667V10" id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10 13.3333H10.0083" id="Vector_3" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[24px] relative shrink-0 w-[64px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['思源黑体:Bold',sans-serif] leading-[24px] min-h-px min-w-px not-italic relative text-[#fb2c36] text-[16px]">紧急求助</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon40 />
      <Text15 />
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[16px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#99a1af] text-[12px] top-[-1.53px] whitespace-nowrap">如遇生命危险，请直接拨打 120</p>
    </div>
  );
}

function Container82() {
  return (
    <div className="absolute bg-[rgba(130,24,26,0.2)] content-stretch flex flex-col gap-[4px] h-[77.067px] items-start left-0 pb-[0.533px] pt-[16.533px] px-[16.533px] rounded-[16px] top-[120px] w-[360px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.533px] border-[rgba(251,44,54,0.3)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container83 />
      <Paragraph17 />
    </div>
  );
}

function Container78() {
  return (
    <div className="absolute h-[197.067px] left-[408px] top-[224px] w-[360px]" data-name="Container">
      <Heading16 />
      <Container79 />
      <Container82 />
    </div>
  );
}

function Container72() {
  return (
    <div className="h-[421.067px] relative shrink-0 w-full" data-name="Container">
      <Container73 />
      <Container76 />
      <Container77 />
      <Container78 />
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="h-[16px] relative shrink-0 w-[237.025px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arimo:Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16px] left-[119px] text-[#6a7282] text-[12px] text-center top-[-1.53px] whitespace-nowrap">© 2026 碧湖社区紧急医疗服务平台 版权所有</p>
      </div>
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="h-[16px] relative shrink-0 w-[108.208px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arimo:Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] font-normal leading-[16px] left-[54px] text-[#6a7282] text-[12px] text-center top-[-1.53px] whitespace-nowrap">浙ICP备12345678号</p>
      </div>
    </div>
  );
}

function Link11() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['思源黑体:Regular',sans-serif] leading-[16px] left-[24px] not-italic text-[#6a7282] text-[12px] text-center top-[-1.53px] whitespace-nowrap">隐私政策</p>
      </div>
    </div>
  );
}

function Link12() {
  return (
    <div className="h-[16px] relative shrink-0 w-[48px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['思源黑体:Regular',sans-serif] leading-[16px] left-[24px] not-italic text-[#6a7282] text-[12px] text-center top-[-1.53px] whitespace-nowrap">服务条款</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="h-[16px] relative shrink-0 w-[112px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start relative size-full">
        <Link11 />
        <Link12 />
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="h-[16px] relative shrink-0 w-[244.208px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <Paragraph19 />
        <Container86 />
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex h-[48.533px] items-center justify-between pt-[0.533px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#1e2939] border-solid border-t-[0.533px] inset-0 pointer-events-none" />
      <Paragraph18 />
      <Container85 />
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] h-[517.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Container72 />
      <Container84 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#101828] content-stretch flex flex-col h-[614.133px] items-start left-[-1px] pt-[48.533px] px-[105.6px] top-[2573px] w-[979.2px]" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[#1e2939] border-solid border-t-[0.533px] inset-0 pointer-events-none" />
      <Container71 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f5f5f5] relative size-full" data-name="急救设施查询跳转">
      <Root />
      <Footer />
    </div>
  );
}