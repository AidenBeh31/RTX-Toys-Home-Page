const fs = require('fs');
const path = require('path');
const file_path = path.join(__dirname, 'src', 'imports', 'Html→Body.tsx');
let content = fs.readFileSync(file_path, 'utf-8');
const import_str = `
import { loadEditableContent } from "../app/contentStore";

function ShopLink({ children }: { children: React.ReactNode }) {
  const content = loadEditableContent();
  const shopUrl = content.links[0]?.url || "#";
  const validUrl = shopUrl === "#" ? "#" : (shopUrl.match(/^(http|https|mailto):/) ? shopUrl : "https://" + shopUrl);
  return (
    <a href={validUrl} target="_blank" rel="noreferrer" style={{textDecoration: 'none', display: 'contents'}}>
      {children}
    </a>
  );
}
`;
if (!content.includes('ShopLink')) {
  content = content.replace('import imgRtxToysLogo from "figma:asset/067e32df28da473e6a6cf6e156d3daea9892cc4c.png";\n', 'import imgRtxToysLogo from "figma:asset/067e32df28da473e6a6cf6e156d3daea9892cc4c.png";\n' + import_str);
}
const functions = ['Button', 'Overlay1', 'Overlay3', 'Overlay4', 'Overlay5', 'Overlay6', 'Overlay7', 'Overlay8'];
functions.forEach(fn => {
  const fn_start = content.indexOf(`function ${fn}() {\n  return (\n`);
  if (fn_start !== -1) {
    const fn_end = content.indexOf('  );\n}', fn_start);
    if (fn_end !== -1) {
      let body = content.substring(fn_start, fn_end);
      if (!body.includes('<ShopLink>')) {
        let new_body = body.replace('return (\n', 'return (\n    <ShopLink>\n');
        content = content.substring(0, fn_start) + new_body + '    </ShopLink>\n' + content.substring(fn_end);
      }
    }
  }
});
fs.writeFileSync(file_path, content, 'utf-8');
console.log('Success');
