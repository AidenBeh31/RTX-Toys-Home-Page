const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'src/app/AdminPage.tsx');

const adminCode = `
/// <reference path="../types/react-shim.d.ts" />
import * as React from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import {
  defaultEditableContent,
  loadEditableContent,
  saveEditableContent,
  type EditableContent,
  type Product,
} from "./contentStore";

async function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
}

export default function AdminPage() {
  const [content, setContent] = React.useState(() => loadEditableContent() as EditableContent);
  const [statusMessage, setStatusMessage] = React.useState("");

  const productRows = React.useMemo(() => {
    return content.products.map((item: Product, index: number) => (
      <div className="grid gap-3 rounded-lg border border-pink-200 bg-white p-4 shadow-sm" key={item.id}>
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-pink-700">Product {index + 1} {index === 0 && "(Featured)"}</h3>
          <Button size="sm" variant="destructive" onClick={() => {
            const next = structuredClone(content);
            next.products.splice(index, 1);
            setContent(next);
          }}>Remove</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-500">Name</label>
            <Input value={item.name} onChange={e => { const next = structuredClone(content); next.products[index].name = e.target.value; setContent(next); }} />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500">Price</label>
            <Input value={item.price} onChange={e => { const next = structuredClone(content); next.products[index].price = e.target.value; setContent(next); }} />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-500">Description / Subtitle</label>
            <Input value={item.description} onChange={e => { const next = structuredClone(content); next.products[index].description = e.target.value; setContent(next); }} />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-500">Shop Link URL</label>
            <Input value={item.link} onChange={e => { const next = structuredClone(content); next.products[index].link = e.target.value; setContent(next); }} />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-500">Image</label>
            <div className="flex flex-col gap-2 mt-1">
              <input type="file" accept="image/*" className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100"
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  if (file) {
                    try {
                      const compressedBase64 = await compressImage(file);
                      const next = structuredClone(content);
                      next.products[index].image = compressedBase64;
                      setContent(next);
                    } catch (e) { alert("Failed to compress image"); }
                  }
                }}
              />
              {item.image.startsWith("data:image/") ? (
                <div className="flex gap-4 items-center text-xs text-pink-600 bg-pink-50 p-2 rounded">
                  <span>Uploaded Image: {(item.image.length / 1024).toFixed(1)} KB</span>
                  <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => {
                    const next = structuredClone(content);
                    next.products[index].image = "";
                    setContent(next);
                  }}>Remove</Button>
                </div>
              ) : (
                <Input placeholder="Or paste Image URL here" value={item.image} onChange={e => { const next = structuredClone(content); next.products[index].image = e.target.value; setContent(next); }} />
              )}
            </div>
          </div>
        </div>
      </div>
    ));
  }, [content]);

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <section className="rounded-xl border border-pink-200 bg-pink-50 p-4">
        <h1 className="text-xl font-semibold text-pink-800">Admin: Edit Website Content</h1>
        <p className="mt-1 text-sm text-pink-700">
          Update your content here, then click save. Changes are stored in your browser for this site.
        </p>
      </section>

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

      <section className="grid gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">Products</h2>
          <Button onClick={() => {
            const next = structuredClone(content);
            next.products.push({
              id: 'prod-' + Date.now(),
              name: "New Product",
              description: "Description",
              price: "$99.99",
              image: "",
              link: "https://"
            });
            setContent(next);
          }}>+ Add Product</Button>
        </div>
        <div className="grid gap-4">
          {productRows}
          {content.products.length === 0 && <p className="text-slate-500 text-sm">No products found. Add one above.</p>}
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        <Button
          type="button"
          onClick={() => {
            saveEditableContent(content);
            setStatusMessage("Saved. Open the homepage to see updates.");
          }}
        >
          Save changes
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if(confirm("Reset to defaults? All custom products will be lost.")) {
              setContent(defaultEditableContent);
              saveEditableContent(defaultEditableContent);
              setStatusMessage("Reset to defaults.");
            }
          }}
        >
          Reset defaults
        </Button>
        <Button type="button" variant="outline" onClick={() => (window.location.href = "./index.html")}>
          Back to homepage
        </Button>
      </section>

      {statusMessage ? <p className="text-sm font-bold text-emerald-700">{statusMessage}</p> : null}
    </main>
  );
}
`;

fs.writeFileSync(filePath, adminCode, 'utf-8');
console.log('Success AdminPage');
