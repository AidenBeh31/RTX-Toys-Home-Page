const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/app/contentStore.ts');
let code = fs.readFileSync(filePath, 'utf-8');

code = code.replace(/return \{\r?\n\s*links: parsed\.links \?\? defaultEditableContent\.links,\r?\n\s*images: parsed\.images \?\? defaultEditableContent\.images,\r?\n\s*\};/, `return {\n      links: parsed.links ?? defaultEditableContent.links,\n      images: parsed.images ?? defaultEditableContent.images,\n      texts: parsed.texts ?? defaultEditableContent.texts,\n    };`);

fs.writeFileSync(filePath, code, 'utf-8');
console.log('Fixed contentStore.ts!');
