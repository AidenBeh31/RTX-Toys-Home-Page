const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/app/AdminPage.tsx');
let code = fs.readFileSync(filePath, 'utf-8');

code = code.replace(
  /className="font-semibold text-slate-700 bg-slate-50"\n\s*\/>/,
  `className="font-semibold text-slate-700 bg-slate-50"\n          />\n          <Input\n            value={content.texts?.productSubtitles?.[index] || ""}\n            onChange={(event) => {\n              const next = structuredClone(content);\n              if (!next.texts) next.texts = { ...defaultEditableContent.texts };\n              if (!next.texts.productSubtitles) next.texts.productSubtitles = [...defaultEditableContent.texts.productSubtitles];\n              next.texts.productSubtitles[index] = event.target.value;\n              setContent(next);\n            }}\n            placeholder="Product Subtitle"\n            className="text-slate-600 bg-slate-50 text-sm"\n          />`
);

const globalTextsSection = `
      <section className="grid gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">Global Text Content</h2>
        </div>
        <div className="grid gap-4 rounded-lg border border-pink-100 bg-white p-4">
          <div>
            <label className="text-sm font-semibold text-slate-700">Hero Section</label>
            <Input className="mb-2 mt-1" value={content.texts?.heroTagline || ""} onChange={(e) => { const next = structuredClone(content); if(!next.texts) next.texts = defaultEditableContent.texts; next.texts.heroTagline = e.target.value; setContent(next); }} placeholder="Hero Tagline" />
            <Input className="mb-2" value={content.texts?.heroSubtitle1 || ""} onChange={(e) => { const next = structuredClone(content); if(!next.texts) next.texts = defaultEditableContent.texts; next.texts.heroSubtitle1 = e.target.value; setContent(next); }} placeholder="Hero Subtitle 1" />
            <Input value={content.texts?.heroSubtitle2 || ""} onChange={(e) => { const next = structuredClone(content); if(!next.texts) next.texts = defaultEditableContent.texts; next.texts.heroSubtitle2 = e.target.value; setContent(next); }} placeholder="Hero Subtitle 2" />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Collection Title</label>
            <Input className="mt-1" value={content.texts?.collectionTitle || ""} onChange={(e) => { const next = structuredClone(content); if(!next.texts) next.texts = defaultEditableContent.texts; next.texts.collectionTitle = e.target.value; setContent(next); }} placeholder="Our Shop Collection" />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Footer Text</label>
            <Input className="mb-2 mt-1" value={content.texts?.footerTagline1 || ""} onChange={(e) => { const next = structuredClone(content); if(!next.texts) next.texts = defaultEditableContent.texts; next.texts.footerTagline1 = e.target.value; setContent(next); }} placeholder="Footer Tagline 1" />
            <Input value={content.texts?.footerTagline2 || ""} onChange={(e) => { const next = structuredClone(content); if(!next.texts) next.texts = defaultEditableContent.texts; next.texts.footerTagline2 = e.target.value; setContent(next); }} placeholder="Footer Tagline 2" />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Contact Info</label>
            <Input className="mb-2 mt-1" value={content.texts?.email || ""} onChange={(e) => { const next = structuredClone(content); if(!next.texts) next.texts = defaultEditableContent.texts; next.texts.email = e.target.value; setContent(next); }} placeholder="Email" />
            <Input value={content.texts?.phone || ""} onChange={(e) => { const next = structuredClone(content); if(!next.texts) next.texts = defaultEditableContent.texts; next.texts.phone = e.target.value; setContent(next); }} placeholder="Phone" />
          </div>
        </div>
      </section>
`;

code = code.replace(/<section className="grid gap-3">\s*<div className="flex items-center justify-between">\s*<h2 className="text-lg font-semibold text-slate-800">Shop Now Button Links<\/h2>/, globalTextsSection + '\n\n      <section className="grid gap-3">\n        <div className="flex items-center justify-between">\n          <h2 className="text-lg font-semibold text-slate-800">Shop Now Button Links</h2>');

fs.writeFileSync(filePath, code, 'utf-8');
console.log('Success AdminPage.tsx');
