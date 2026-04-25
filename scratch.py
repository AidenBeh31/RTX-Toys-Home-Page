import os

file_path = r"C:\Users\ASUS\Downloads\Webpagedevelopment-main\src\imports\Html→Body.tsx"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

import_str = """
import { loadEditableContent } from "../app/contentStore";

function ShopLink({ children }: { children: React.ReactNode }) {
  const content = loadEditableContent();
  const shopUrl = content.links[0]?.url || "#";
  const validUrl = shopUrl === "#" ? "#" : (shopUrl.match(/^(http|https|mailto):/) ? shopUrl : `https://${shopUrl}`);
  return (
    <a href={validUrl} target="_blank" rel="noreferrer" style={{textDecoration: 'none', display: 'contents'}}>
      {children}
    </a>
  );
}
"""

if "ShopLink" not in content:
    content = content.replace('import imgRtxToysLogo from "figma:asset/067e32df28da473e6a6cf6e156d3daea9892cc4c.png";\n', 'import imgRtxToysLogo from "figma:asset/067e32df28da473e6a6cf6e156d3daea9892cc4c.png";\n' + import_str)

functions = ['Button', 'Overlay1', 'Overlay3', 'Overlay4', 'Overlay5', 'Overlay6', 'Overlay7', 'Overlay8']

for fn in functions:
    fn_start = content.find(f"function {fn}() {{\n  return (\n")
    if fn_start == -1:
        continue
    
    fn_end = content.find("  );\n}", fn_start)
    if fn_end == -1:
        continue
        
    body = content[fn_start:fn_end]
    if "<ShopLink>" in body:
        continue
        
    new_body = body.replace("return (\n", "return (\n    <ShopLink>\n")
    content = content[:fn_start] + new_body + "    </ShopLink>\n" + content[fn_end:]

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)
print("Success")
