const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/imports/Html→Body.tsx');
let code = fs.readFileSync(filePath, 'utf-8');

let pTagRegex = /<p\s+(className="[^"]*")\s*>([\s\S]*?)<\/p>/g;
let lastOffset = 0;
let delayCount = 0;

code = code.replace(pTagRegex, (match, classNameAttr, innerText, offset) => {
  if (innerText.includes('Shop Now') || innerText.includes('RTX TOYS') || innerText.includes('CONTACT US')) {
    return match;
  }
  
  if (offset - lastOffset > 250) {
    delayCount = 0;
  } else {
    delayCount++;
  }
  lastOffset = offset;
  
  const delay = delayCount * 0.15;

  return `<motion.p \n      initial={{ opacity: 0, y: 15 }} \n      whileInView={{ opacity: 1, y: 0 }} \n      viewport={{ once: true, margin: "-10px" }} \n      transition={{ duration: 0.6, delay: ${delay}, ease: "easeOut" }} \n      ${classNameAttr}\n    >${innerText}</motion.p>`;
});

fs.writeFileSync(filePath, code, 'utf-8');
console.log('Success');
