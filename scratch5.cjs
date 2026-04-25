const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/imports/Html→Body.tsx');
let code = fs.readFileSync(filePath, 'utf-8');

const replacements = [
  {
    find: /function Container6\(\) \{[\s\S]*?Dreamy Villa<\/p>\s*<p className="leading-\[24px\] text-\[rgba\(255,255,255,0\.8\)\]">A world of stories in every room\.<\/p>[\s\S]*?<\/div>\n\s*\);\n\}/,
    replace: `function Container6() {
  const label = loadEditableContent().links[0]?.label || "Dreamy Villa";
  return (
    <div className="absolute bottom-px left-px pointer-events-none" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[24px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-white w-[237.52px]">
          <p className="leading-[24px] mb-0">{label}</p>
          <p className="leading-[24px] text-[rgba(255,255,255,0.8)]">A world of stories in every room.</p>
        </div>
      </div>
    </div>
  );
}`
  },
  {
    find: /function Heading3\(\) \{[\s\S]*?<\/div>\n\s*\);\n\}/,
    replace: `function Heading3() {
  const label = loadEditableContent().links[1]?.label || "Hello Kitty & Kuromi Dream Villa Dollhouse";
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a43073] text-[14px] w-full">
        <p className="leading-[20px]">{label}</p>
      </div>
    </div>
  );
}`
  },
  {
    find: /function Heading4\(\) \{[\s\S]*?<\/div>\n\s*\);\n\}/,
    replace: `function Heading4() {
  const label = loadEditableContent().links[2]?.label || "Hello Kitty Dream Villa Fully Dollhouse";
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a43073] text-[14px] w-full">
        <p className="leading-[20px]">{label}</p>
      </div>
    </div>
  );
}`
  },
  {
    find: /function Heading5\(\) \{[\s\S]*?<\/div>\n\s*\);\n\}/,
    replace: `function Heading5() {
  const label = loadEditableContent().links[3]?.label || "Kuromi Princess DIY Castle";
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a43073] text-[14px] w-full">
        <p className="leading-[20px]">{label}</p>
      </div>
    </div>
  );
}`
  },
  {
    find: /function Heading6\(\) \{[\s\S]*?<\/div>\n\s*\);\n\}/,
    replace: `function Heading6() {
  const label = loadEditableContent().links[4]?.label || "Cute Ride-On Wiggle Car for Toddlers";
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a43073] text-[14px] w-full">
        <p className="leading-[20px]">{label}</p>
      </div>
    </div>
  );
}`
  },
  {
    find: /function Heading7\(\) \{[\s\S]*?<\/div>\n\s*\);\n\}/,
    replace: `function Heading7() {
  const label = loadEditableContent().links[5]?.label || "RC Monster Truck 1:12 4WD Off-Road";
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a43073] text-[14px] w-full">
        <p className="leading-[20px]">{label}</p>
      </div>
    </div>
  );
}`
  },
  {
    find: /function Heading8\(\) \{[\s\S]*?<\/div>\n\s*\);\n\}/,
    replace: `function Heading8() {
  const label = loadEditableContent().links[6]?.label || "F1 Racing Building Block Car";
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a43073] text-[14px] w-full">
        <p className="leading-[20px]">{label}</p>
      </div>
    </div>
  );
}`
  },
  {
    find: /function Heading9\(\) \{[\s\S]*?<\/div>\n\s*\);\n\}/,
    replace: `function Heading9() {
  const label = loadEditableContent().links[7]?.label || "Kuromi Kids Projection Drawing Desk";
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a43073] text-[14px] w-full">
        <p className="leading-[20px]">{label}</p>
      </div>
    </div>
  );
}`
  }
];

for (const rep of replacements) {
  if (!code.match(rep.find)) {
    console.error('Could not find match for', rep.find);
    process.exit(1);
  }
  code = code.replace(rep.find, rep.replace);
}

fs.writeFileSync(filePath, code, 'utf-8');
console.log('Success');
