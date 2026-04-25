const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/imports/Html→Body.tsx');
let code = fs.readFileSync(filePath, 'utf-8');

const injectedCode = `
function DynamicFeaturedCard({ product }: { product: any }) {
  const validUrl = product.link === "#" ? "#" : (product.link.match(/^(http|https|mailto):/) ? product.link : "https://" + product.link);
  return (
    <AnimatedCard delayIndex={0}>
      <div className="bg-[rgba(255,255,255,0)] h-[400px] relative rounded-[32px] shrink-0 w-full">
        <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full group">
          <a href={validUrl} target="_blank" rel="noreferrer" style={{ display: 'contents' }}>
            <img alt="" className="group-hover:scale-[1.03] transition-transform duration-700 ease-out" src={product.image || "https://placehold.co/800x800/png"} style={{ pointerEvents: 'auto', objectFit: 'cover', width: '100%', height: '100%', left: 0, top: 0, position: 'absolute' }} />
          </a>
          <div className="absolute bg-gradient-to-t from-[rgba(164,48,115,0.8)] inset-px to-[rgba(164,48,115,0)] pointer-events-none" />
          
          <div className="absolute bottom-[24px] left-[24px] right-[24px] flex flex-col gap-[8px] items-start pointer-events-none">
            <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold text-white text-[24px] w-full">
               <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }} className="mb-0">{product.name}</motion.p>
            </div>
            <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium text-[rgba(255,255,255,0.85)] text-[14px] w-full">
               <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }} className="mb-0">{product.description}</motion.p>
            </div>
            <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold text-pink-300 text-[18px] w-full">
               <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }} className="mb-0">{product.price}</motion.p>
            </div>
            <a href={validUrl} target="_blank" rel="noreferrer" style={{textDecoration: 'none', display: 'contents', pointerEvents: 'auto'}}>
                <motion.div animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }} whileHover={{ scale: 1.08, transition: { duration: 0.2 } }} whileTap={{ scale: 0.95 }} className="bg-white flex flex-row items-center justify-center p-[6px_16px] relative rounded-[16px] shrink-0 self-start mt-2 pointer-events-auto shadow-md">
                  <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a43073] text-[14px]">
                    <p className="leading-[24px]">Shop Now</p>
                  </div>
                </motion.div>
            </a>
          </div>

        </div>
        <div aria-hidden="true" className="absolute border border-[rgba(251,207,232,0.5)] border-solid inset-0 pointer-events-none rounded-[32px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
      </div>
    </AnimatedCard>
  );
}

function DynamicProductCard({ product, index }: { product: any, index: number }) {
  const validUrl = product.link === "#" ? "#" : (product.link.match(/^(http|https|mailto):/) ? product.link : "https://" + product.link);
  return (
    <AnimatedCard delayIndex={index}>
      <div className="bg-white relative rounded-[32px] shrink-0 w-full" data-name="Background">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[16px] items-center p-[12px] relative size-full">
            <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[32px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]" data-name="Overlay+Shadow" />
            
            <div className="bg-[rgba(255,255,255,0)] h-[132px] overflow-clip p-px relative rounded-[20px] shrink-0 w-[132px]">
              <a href={validUrl} target="_blank" rel="noreferrer" style={{ display: 'contents' }}>
                <img alt="" className="group-hover:scale-[1.03] transition-transform duration-700 ease-out" src={product.image || "https://placehold.co/400x400/png"} style={{ pointerEvents: 'auto', objectFit: 'cover', width: '100%', height: '100%', left: 0, top: 0, position: 'absolute' }} />
              </a>
              <div className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[20px]" />
            </div>

            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative z-10">
              
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#1a0e13] text-[18px] w-full">
                  <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10px" }} transition={{ duration: 0.6, delay: 0, ease: "easeOut" }} className="leading-[24px] mb-0">{product.name}</motion.p>
                </div>
              </div>

              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full mt-1">
                <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#544249] text-[14px] w-full">
                  <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10px" }} transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }} className="leading-[16px]">{product.description}</motion.p>
                </div>
              </div>

              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full mt-1">
                <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-pink-600 text-[16px] w-full">
                  <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10px" }} transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }} className="leading-[16px]">{product.price}</motion.p>
                </div>
              </div>

              <a href={validUrl} target="_blank" rel="noreferrer" style={{textDecoration: 'none', display: 'contents'}}>
                <motion.div animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }} whileHover={{ scale: 1.08, transition: { duration: 0.2 } }} whileTap={{ scale: 0.95 }} className="bg-[#1a0e13] flex flex-row items-center justify-center p-[6px_16px] relative rounded-[16px] shrink-0 self-start mt-2 pointer-events-auto shadow-md">
                  <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-white text-[14px]">
                    <p className="leading-[24px]">Shop Now</p>
                  </div>
                </motion.div>
              </a>

            </div>
          </div>
        </div>
      </div>
    </AnimatedCard>
  );
}
`;

if (!code.includes('DynamicFeaturedCard')) {
  code = code.replace(/function Container5\(\)\s*\{/, injectedCode + '\nfunction Container5() {');
}

code = code.replace(
  /function Container5\(\) \{[\s\S]*?<\/div>\n\s*\);\n\}/,
  `function Container5() {
  const content = loadEditableContent();
  const featuredProduct = content.products?.[0];
  const secondaryProducts = content.products?.slice(1) || [];

  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      {featuredProduct && <DynamicFeaturedCard product={featuredProduct} />}
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
        {secondaryProducts.map((p, i) => (
          <DynamicProductCard key={p.id} product={p} index={i + 1} />
        ))}
      </div>
    </div>
  );
}`
);

fs.writeFileSync(filePath, code, 'utf-8');
console.log('Success HtmlBody refactor');
