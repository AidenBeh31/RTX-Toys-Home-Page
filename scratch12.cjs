const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/imports/Html→Body.tsx');
let code = fs.readFileSync(filePath, 'utf-8');

const rep = (search, replace) => {
  code = code.replace(search, replace);
};

rep('{`Safe & Fun Toys For Growing Kids!`}', '{loadEditableContent().texts?.heroTagline || "Safe & Fun Toys For Growing Kids!"}');
rep('{`Offering fun, affordable & high-quality toys`}', '{loadEditableContent().texts?.heroSubtitle1 || "Offering fun, affordable & high-quality toys"}');
rep('{`for kids & collectors`}', '{loadEditableContent().texts?.heroSubtitle2 || "for kids & collectors"}');
rep('>Our Shop Collection<', '>{loadEditableContent().texts?.collectionTitle || "Our Shop Collection"}<');

rep('{`Safe & Durable • Kid-Friendly Design •`}', '{loadEditableContent().texts?.footerTagline1 || "Safe & Durable • Kid-Friendly Design •"}');
rep('>Loved by Parents<', '>{loadEditableContent().texts?.footerTagline2 || "Loved by Parents"}<');

rep('>rtxtoystrading@gmail.com<', '>{loadEditableContent().texts?.email || "rtxtoystrading@gmail.com"}<');
rep('>017-7865543<', '>{loadEditableContent().texts?.phone || "017-7865543"}<');

// Subtitles
rep('>A world of stories in every room.<', '>{loadEditableContent().texts?.productSubtitles?.[0] || "A world of stories in every room."}<');
rep('>Build • Play • Imagine<', '>{loadEditableContent().texts?.productSubtitles?.[1] || "Build • Play • Imagine"}<');
rep('>Create • Decorate • Dream<', '>{loadEditableContent().texts?.productSubtitles?.[2] || "Create • Decorate • Dream"}<');
rep('>Create • Build • Imagine<', '>{loadEditableContent().texts?.productSubtitles?.[2] || "Create • Build • Imagine"}<'); // if it was changed
rep('>Play • Build • Imagine<', '>{loadEditableContent().texts?.productSubtitles?.[3] || "Play • Build • Imagine"}<');
rep('>Stable • Safe • Smooth<', '>{loadEditableContent().texts?.productSubtitles?.[4] || "Stable • Safe • Smooth"}<');
rep('>4WD • Alloy • Effect<', '>{loadEditableContent().texts?.productSubtitles?.[5] || "4WD • Alloy • Effect"}<');
rep('>Cool • Great • Build<', '>{loadEditableContent().texts?.productSubtitles?.[6] || "Cool • Great • Build"}<');
rep('>Wipe • Safe • Drawing<', '>{loadEditableContent().texts?.productSubtitles?.[7] || "Wipe • Safe • Drawing"}<');

fs.writeFileSync(filePath, code, 'utf-8');
console.log('Success HtmlBody.tsx');
