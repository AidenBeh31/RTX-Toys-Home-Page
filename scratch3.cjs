const fs = require('fs');
const path = require('path');
const file_path = path.join(__dirname, 'src', 'imports', 'Html→Body.tsx');
let content = fs.readFileSync(file_path, 'utf-8');

const oldShopLinkDef = `function ShopLink({ children }: { children: React.ReactNode }) {\n  const content = loadEditableContent();\n  const shopUrl = content.links[0]?.url || "#";`;

const newShopLinkDef = `function ShopLink({ children, index }: { children: React.ReactNode, index: number }) {\n  const content = loadEditableContent();\n  const shopUrl = content.links[index]?.url || "#";`;

content = content.replace(oldShopLinkDef, newShopLinkDef);

const map = {
  'Button': 0,
  'Overlay1': 1,
  'Overlay3': 2,
  'Overlay4': 3,
  'Overlay5': 4,
  'Overlay6': 5,
  'Overlay7': 6,
  'Overlay8': 7
};

for (const [fn, idx] of Object.entries(map)) {
  const fn_start = content.indexOf(`function ${fn}() {\n  return (\n    <ShopLink>`);
  if (fn_start !== -1) {
     content = content.replace(`function ${fn}() {\n  return (\n    <ShopLink>`, `function ${fn}() {\n  return (\n    <ShopLink index={${idx}}>`);
  }
}

fs.writeFileSync(file_path, content, 'utf-8');
console.log('Success');
