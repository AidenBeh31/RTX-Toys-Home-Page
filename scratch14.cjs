const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/app/contentStore.ts');

const contentStoreCode = `
export type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  link: string;
};

export type GlobalTexts = {
  heroTagline: string;
  heroSubtitle1: string;
  heroSubtitle2: string;
  collectionTitle: string;
  footerTagline1: string;
  footerTagline2: string;
  email: string;
  phone: string;
};

export type EditableContent = {
  products: Product[];
  texts: GlobalTexts;
};

const STORAGE_KEY = "rtx-toys-editable-content-v5";

export const defaultEditableContent: EditableContent = {
  texts: {
    heroTagline: "Safe & Fun Toys For Growing Kids!",
    heroSubtitle1: "Offering fun, affordable & high-quality toys",
    heroSubtitle2: "for kids & collectors",
    collectionTitle: "Our Shop Collection",
    footerTagline1: "Safe & Durable • Kid-Friendly Design •",
    footerTagline2: "Loved by Parents",
    email: "rtxtoystrading@gmail.com",
    phone: "017-7865543"
  },
  products: [
    {
      id: "prod-1",
      name: "Hello Kitty & Kuromi Dream Villa",
      description: "A world of stories in every room.",
      price: "$129.99",
      image: "",
      link: "https://"
    },
    {
      id: "prod-2",
      name: "Hello Kitty Dream Villa Fully",
      description: "Build • Play • Imagine",
      price: "$149.99",
      image: "",
      link: "https://"
    }
  ]
};

export function loadEditableContent(): EditableContent {
  if (typeof window === "undefined") {
    return defaultEditableContent;
  }

  let saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    const oldSavedV4 = window.localStorage.getItem("rtx-toys-editable-content-v4");
    if (oldSavedV4) {
      try {
        const oldParsed = JSON.parse(oldSavedV4);
        const products: Product[] = [];
        for(let i=0; i< (oldParsed.links?.length || 0); i++) {
          products.push({
            id: 'prod-' + Date.now() + '-' + i,
            name: oldParsed.links[i]?.label || "Product " + (i+1),
            link: oldParsed.links[i]?.url || "https://",
            image: oldParsed.images?.[i]?.url || "",
            description: oldParsed.texts?.productSubtitles?.[i] || "Description",
            price: "$99.99"
          });
        }
        const migrated: EditableContent = { 
          texts: oldParsed.texts || defaultEditableContent.texts,
          products: products.length > 0 ? products : defaultEditableContent.products
        };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      } catch {} 
    }
  }
  if (!saved) {
    return defaultEditableContent;
  }

  try {
    const parsed = JSON.parse(saved) as EditableContent;
    return {
      products: parsed.products ?? defaultEditableContent.products,
      texts: parsed.texts ?? defaultEditableContent.texts,
    };
  } catch {
    return defaultEditableContent;
  }
}

export function saveEditableContent(content: EditableContent): void {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}
`;

fs.writeFileSync(filePath, contentStoreCode, 'utf-8');
console.log('Success contentStore');
