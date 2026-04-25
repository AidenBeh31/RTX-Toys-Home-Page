const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/imports/Html→Body.tsx');
let code = fs.readFileSync(filePath, 'utf-8');

// 1. Import motion
if (!code.includes('import { motion } from "motion/react";')) {
  code = code.replace('import { loadEditableContent }', 'import { motion } from "motion/react";\nimport { loadEditableContent }');
}

// 2. Insert AnimatedCard component
if (!code.includes('function AnimatedCard')) {
  const animatedCardCode = `
function AnimatedCard({ children, delayIndex = 0 }: { children: React.ReactNode, delayIndex?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delayIndex * 0.1, ease: "easeOut" }}
      className="group w-full h-full transition-shadow duration-300 hover:shadow-[0_15px_30px_rgba(164,48,115,0.2)] rounded-[32px]"
    >
      {children}
    </motion.div>
  );
}
`;
  code = code.replace(/function DynamicImage/, animatedCardCode + '\nfunction DynamicImage');
}

// 3. Update DynamicImage for group-hover:scale
code = code.replace(
  /<img alt="" className=\{className\} src=\{imageUrl\} style=\{\{ pointerEvents: 'auto', objectFit: 'cover'/,
  '<img alt="" className={`${className} group-hover:scale-[1.03] transition-transform duration-700 ease-out`} src={imageUrl} style={{ pointerEvents: \'auto\', objectFit: \'cover\''
);

// 4. Update ShopLink for motion and pulse
code = code.replace(
  /<a href=\{validUrl\}[\s\S]*?<\/a>/,
  `<a href={validUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'contents' }}>\n      <motion.div\n        animate={{ scale: [1, 1.03, 1] }}\n        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}\n        whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}\n        whileTap={{ scale: 0.95 }}\n      >\n        {children}\n      </motion.div>\n    </a>`
);

// 5. Update HeroSection for motion slide up
code = code.replace(
  /function HeroSection\(\) \{\n  return \(\n    <div className="relative shrink-0 w-full" data-name="Hero Section">/,
  `function HeroSection() {\n  return (\n    <motion.div \n      initial={{ opacity: 0, y: 50 }} \n      animate={{ opacity: 1, y: 0 }} \n      transition={{ duration: 0.8, ease: "easeOut" }}\n      className="relative shrink-0 w-full" data-name="Hero Section">`
);
code = code.replace(
  // Closing div of HeroSection
  /          <Container \/>\n        <\/div>\n      <\/div>\n    <\/div>\n  \);\n\}/,
  `          <Container />\n        </div>\n      </div>\n    </motion.div>\n  );\n}`
);

// 6. Update Container5 for FeaturedImageCard
code = code.replace(
  /<FeaturedImageCard \/>/,
  `<AnimatedCard delayIndex={0}><FeaturedImageCard /></AnimatedCard>`
);

// 7. Update SecondaryProductCardsListNoGaps for the rest of the cards
code = code.replace(
  /function SecondaryProductCardsListNoGaps\(\) \{[\s\S]*?<Background \/>\n\s*<Background1 \/>\n\s*<Background2 \/>\n\s*<Background4 \/>\n\s*<Background6 \/>\n\s*<Background8 \/>\n\s*<Background10 \/>/,
  `function SecondaryProductCardsListNoGaps() {\n  return (\n    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Secondary Product Cards List (No Gaps)">\n      <AnimatedCard delayIndex={1}><Background /></AnimatedCard>\n      <AnimatedCard delayIndex={2}><Background1 /></AnimatedCard>\n      <AnimatedCard delayIndex={3}><Background2 /></AnimatedCard>\n      <AnimatedCard delayIndex={4}><Background4 /></AnimatedCard>\n      <AnimatedCard delayIndex={5}><Background6 /></AnimatedCard>\n      <AnimatedCard delayIndex={6}><Background8 /></AnimatedCard>\n      <AnimatedCard delayIndex={7}><Background10 /></AnimatedCard>`
);

fs.writeFileSync(filePath, code, 'utf-8');
console.log('Success');
