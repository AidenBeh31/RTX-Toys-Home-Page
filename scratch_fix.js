const fs = require('fs');
let code = fs.readFileSync('src/imports/Html→Body.tsx', 'utf-8');
code = code.replace(/\.products\?\.\[.*?\]\?\.(label|name|url)/g, '.products?.[0]?.name');
fs.writeFileSync('src/imports/Html→Body.tsx', code);
