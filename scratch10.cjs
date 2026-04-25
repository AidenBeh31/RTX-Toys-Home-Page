const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/app/contentStore.ts');
let code = fs.readFileSync(filePath, 'utf-8');

code = code.replace(/export type EditableImage = \{[\s\S]*?\};/, `export type EditableImage = {\n  id: string;\n  alt: string;\n  url: string;\n};\n\nexport type GlobalTexts = {\n  heroTagline: string;\n  heroSubtitle1: string;\n  heroSubtitle2: string;\n  collectionTitle: string;\n  productSubtitles: string[];\n  footerTagline1: string;\n  footerTagline2: string;\n  email: string;\n  phone: string;\n};`);

code = code.replace(/export type EditableContent = \{[\s\S]*?\};/, `export type EditableContent = {\n  links: EditableLink[];\n  images: EditableImage[];\n  texts: GlobalTexts;\n};`);

code = code.replace(/const STORAGE_KEY = "rtx-toys-editable-content-v3";/, `const STORAGE_KEY = "rtx-toys-editable-content-v4";`);

code = code.replace(/export const defaultEditableContent: EditableContent = \{/, `export const defaultEditableContent: EditableContent = {\n  texts: {\n    heroTagline: "Safe & Fun Toys For Growing Kids!",\n    heroSubtitle1: "Offering fun, affordable & high-quality toys",\n    heroSubtitle2: "for kids & collectors",\n    collectionTitle: "Our Shop Collection",\n    productSubtitles: [\n      "A world of stories in every room.",\n      "Build • Play • Imagine",\n      "Create • Build • Imagine",\n      "Play • Build • Imagine",\n      "Stable • Safe • Smooth",\n      "4WD • Alloy • Effect",\n      "Cool • Great • Build",\n      "Wipe • Safe • Drawing"\n    ],\n    footerTagline1: "Safe & Durable • Kid-Friendly Design •",\n    footerTagline2: "Loved by Parents",\n    email: "rtxtoystrading@gmail.com",\n    phone: "017-7865543"\n  },`);

code = code.replace(/return \{\n\s*links: parsed\.links \?\? defaultEditableContent\.links,\n\s*images: parsed\.images \?\? defaultEditableContent\.images,\n\s*\};/, `return {\n      links: parsed.links ?? defaultEditableContent.links,\n      images: parsed.images ?? defaultEditableContent.images,\n      texts: parsed.texts ?? defaultEditableContent.texts,\n    };`);

code = code.replace(/const saved = window\.localStorage\.getItem\(STORAGE_KEY\);/, `let saved = window.localStorage.getItem(STORAGE_KEY);\n  if (!saved) {\n    const oldSaved = window.localStorage.getItem("rtx-toys-editable-content-v3");\n    if (oldSaved) {\n      try {\n        const oldParsed = JSON.parse(oldSaved);\n        const migrated = { ...defaultEditableContent, links: oldParsed.links || defaultEditableContent.links, images: oldParsed.images || defaultEditableContent.images };\n        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));\n        return migrated;\n      } catch {} \n    }\n  }`);

fs.writeFileSync(filePath, code, 'utf-8');
console.log('Success contentStore.ts');
