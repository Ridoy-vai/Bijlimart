"use client";

import { useState, useCallback } from "react";

const CATEGORIES = [
  "Smartphones", "Laptops", "Gaming Laptop", "Headphones",
  "Earbuds", "Smartwatch", "Television", "Camera", "Accessories",
];
const WAREHOUSES = ["DHK-WH-01", "DHK-WH-02", "DHK-WH-03"];
const BARCODE_TYPES = ["EAN-13", "EAN-8", "UPC-A", "QR"];
const WARRANTY_UNITS = ["months", "years"];
const WEIGHT_UNITS = ["g", "kg", "lbs"];
const STATUSES = ["active", "inactive", "draft"];

const INITIAL_FORM = {
  title: "", slug: "", brand: "", category: "", subcategory: "",
  status: "active", featured: false, price: "", salePrice: "",
  sku: "", barcode: "", barcodeType: "EAN-13", stock: "", lowStock: "10",
  warehouse: "DHK-WH-01", weight: "", weightUnit: "g", dimH: "", dimW: "",
  dimD: "", specDisplay: "", specProcessor: "", specRam: "", specStorage: "",
  specBattery: "", specOs: "", specConnectivity: "", specWater: "",
  specExtra: "", warrantyDuration: "", warrantyUnit: "months", warrantyType: "",
  madeIn: "", thumbnail: "", rating: "",
};

const INITIAL_VARIANT = { id: 1, color: "", colorHex: "#000000", storage: "", sku: "", stock: "" };

function SectionHeader({ icon, title }) {
  return (
    <div className="flex items-center gap-2 mb-5 pb-3 border-b border-zinc-100">
      <span className="text-zinc-400 text-base">{icon}</span>
      <h3 className="text-xs font-semibold tracking-widest uppercase text-zinc-400">
        {title}
      </h3>
    </div>
  );
}

function Field({ label, required, children, className = "" }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-xs font-medium text-zinc-500">
        {label}
        {required && <span className="text-rose-400 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-800 placeholder:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-800 focus:border-transparent transition-all duration-150";

const selectCls =
  "w-full px-3 py-2 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-800 focus:border-transparent transition-all duration-150 appearance-none cursor-pointer";

export default function ProductAddForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [variants, setVariants] = useState([INITIAL_VARIANT]);
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const slugify = (str) =>
    str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const handleTitleChange = (val) => {
    set("title", val);
    set("slug", slugify(val));
  };

  const discountPercent =
    form.price && form.salePrice && Number(form.salePrice) < Number(form.price)
      ? (((Number(form.price) - Number(form.salePrice)) / Number(form.price)) * 100).toFixed(2)
      : null;

  const addTag = useCallback(() => {
    const t = tagInput.trim().replace(",", "");
    if (t && !tags.includes(t)) setTags((prev) => [...prev, t]);
    setTagInput("");
  }, [tagInput, tags]);

  const removeTag = (i) => setTags((prev) => prev.filter((_, idx) => idx !== i));

  const addVariant = () =>
    setVariants((prev) => [
      ...prev,
      { id: Date.now(), color: "", colorHex: "#3b82f6", storage: "", sku: "", stock: "" },
    ]);

  const removeVariant = (id) =>
    setVariants((prev) => prev.filter((v) => v.id !== id));

  const updateVariant = (id, key, value) =>
    setVariants((prev) =>
      prev.map((v) => (v.id === id ? { ...v, [key]: value } : v))
    );

  const MAX_TEXT_LENGTH = 500;
  const MAX_TITLE_LENGTH = 200;

  const sanitizeText = (str) => str.replace(/[<>]/g, "");

  const validate = () => {
    const e = {};
    if (!form.title) e.title = "Required";
    else if (form.title.length > MAX_TITLE_LENGTH) e.title = `Max ${MAX_TITLE_LENGTH} characters`;
    if (!form.sku) e.sku = "Required";
    if (!form.category) e.category = "Required";
    if (!form.price) e.price = "Required";
    else if (Number(form.price) <= 0) e.price = "Must be positive";
    if (form.salePrice && Number(form.salePrice) < 0) e.salePrice = "Cannot be negative";
    if (!form.stock) e.stock = "Required";
    else if (Number(form.stock) < 0) e.stock = "Cannot be negative";
    if (form.rating && (Number(form.rating) < 0 || Number(form.rating) > 5)) e.rating = "Must be 0–5";
    if (form.thumbnail && !/^https:\/\/.+/i.test(form.thumbnail)) e.thumbnail = "Must be a valid HTTPS URL";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  const buildDoc = () => {
    const extraSpecs = Object.create(null);
    form.specExtra.split("\n").forEach((line) => {
      const [k, ...rest] = line.split(":");
      const key = k?.trim();
      if (key && rest.length && !DANGEROUS_KEYS.has(key)) {
        extraSpecs[key] = rest.join(":").trim();
      }
    });

    return {
      title: sanitizeText(form.title).slice(0, MAX_TITLE_LENGTH),
      slug: form.slug,
      brand: sanitizeText(form.brand).slice(0, MAX_TEXT_LENGTH),
      category: form.category,
      subcategory: form.subcategory,
      tags,
      featured: form.featured,
      status: form.status,
      pricing: {
        price: Number(form.price),
        salePrice: form.salePrice ? Number(form.salePrice) : null,
        discountPercent: discountPercent ? Number(discountPercent) : null,
        currency: "BDT",
        taxIncluded: true,
      },
      inventory: {
        stock: Number(form.stock),
        sku: form.sku,
        barcode: form.barcode,
        barcodeType: form.barcodeType,
        lowStockThreshold: Number(form.lowStock),
        warehouse: form.warehouse,
      },
      variants: variants.map((v) => ({
        color: v.color,
        colorHex: v.colorHex,
        storage: v.storage,
        sku: v.sku,
        stock: Number(v.stock) || 0,
      })),
      physicalDetails: {
        weight: { value: Number(form.weight) || null, unit: form.weightUnit },
        dimensions: {
          height: { value: Number(form.dimH) || null, unit: "mm" },
          width:  { value: Number(form.dimW) || null, unit: "mm" },
          depth:  { value: Number(form.dimD) || null, unit: "mm" },
        },
      },
      specifications: {
        display:        form.specDisplay,
        processor:      form.specProcessor,
        ram:            form.specRam,
        storage:        form.specStorage,
        battery:        form.specBattery,
        os:             form.specOs,
        connectivity:   form.specConnectivity,
        waterResistance:form.specWater,
        ...extraSpecs,
      },
      media: {
        thumbnail: form.thumbnail,
        images: form.thumbnail ? [form.thumbnail] : [],
      },
      rating: form.rating ? Number(form.rating) : null,
      warranty: {
        duration: Number(form.warrantyDuration) || null,
        unit: form.warrantyUnit,
        type: form.warrantyType,
      },
      madeIn: form.madeIn,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast("Please fill in required fields", "error");
      return;
    }

    const doc = buildDoc();
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_PROD}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(doc),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err?.error || "Server error");
      }

      const result = await res.json();
      showToast("Product added successfully!");

      // Reset form after successful submit
      handleReset();
    } catch (err) {
      showToast(err.message || "Failed to add product", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setTags([]);
    setTagInput("");
    setVariants([{ ...INITIAL_VARIANT, id: Date.now() }]);
    setErrors({});
  };

  const err = (key) =>
    errors[key] ? (
      <span className="text-xs text-rose-500 mt-0.5">{errors[key]}</span>
    ) : null;

  return (
    <div className="min-h-screen bg-zinc-50 font-sans">

      {/* Sticky Header — title only */}
      <div className="bg-white border-b border-zinc-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <h1 className="text-lg font-semibold text-zinc-900">Add new product</h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Fill in the details below and click <strong className="font-medium text-zinc-600">Add Product</strong> to save
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto px-6 py-8 space-y-4">

        {/* ── Basic Info ── */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-6">
          <SectionHeader icon="📦" title="Basic info" />
          <div className="space-y-4">
            <Field label="Product title" required>
              <input
                className={`${inputCls} ${errors.title ? "border-rose-300 ring-1 ring-rose-300" : ""}`}
                placeholder="e.g. Samsung Galaxy S24 Ultra 512GB"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
              />
              {err("title")}
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Slug">
                <input className={inputCls} placeholder="auto-generated" value={form.slug}
                  onChange={(e) => set("slug", e.target.value)} />
              </Field>
              <Field label="Brand">
                <input className={inputCls} placeholder="e.g. Samsung" value={form.brand}
                  onChange={(e) => set("brand", e.target.value)} />
              </Field>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Field label="Category" required>
                <div className="relative">
                  <select
                    className={`${selectCls} ${errors.category ? "border-rose-300" : ""}`}
                    value={form.category}
                    onChange={(e) => set("category", e.target.value)}
                  >
                    <option value="">Select…</option>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">▾</span>
                </div>
                {err("category")}
              </Field>
              <Field label="Subcategory">
                <input className={inputCls} placeholder="e.g. Android Phones" value={form.subcategory}
                  onChange={(e) => set("subcategory", e.target.value)} />
              </Field>
              <Field label="Status">
                <div className="relative">
                  <select className={selectCls} value={form.status} onChange={(e) => set("status", e.target.value)}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">▾</span>
                </div>
              </Field>
            </div>

            <Field label="Tags">
              <div
                className="flex flex-wrap gap-1.5 p-2 min-h-[42px] bg-zinc-50 border border-zinc-200 rounded-lg cursor-text focus-within:ring-2 focus-within:ring-zinc-800 focus-within:border-transparent transition-all"
                onClick={() => document.getElementById("tag-input").focus()}
              >
                {tags.map((t, i) => (
                  <span key={i} className="flex items-center gap-1 bg-zinc-900 text-white text-xs px-2.5 py-1 rounded-full">
                    {t}
                    <button type="button" onClick={() => removeTag(i)} className="hover:text-zinc-300 transition-colors leading-none">×</button>
                  </span>
                ))}
                <input
                  id="tag-input"
                  className="bg-transparent outline-none text-sm text-zinc-700 placeholder:text-zinc-300 min-w-[100px] flex-1"
                  placeholder={tags.length === 0 ? "Type and press Enter…" : ""}
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === ",") && tagInput.trim()) {
                      e.preventDefault();
                      addTag();
                    } else if (e.key === "Backspace" && !tagInput && tags.length) {
                      removeTag(tags.length - 1);
                    }
                  }}
                />
              </div>
            </Field>

            <label className="flex items-center gap-2 cursor-pointer w-fit">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-zinc-300 accent-zinc-900 cursor-pointer"
                checked={form.featured}
                onChange={(e) => set("featured", e.target.checked)}
              />
              <span className="text-sm text-zinc-600">Mark as featured product</span>
            </label>
          </div>
        </div>

        {/* ── Pricing ── */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-6">
          <SectionHeader icon="💰" title="Pricing" />
          <div className="grid grid-cols-3 gap-4">
            <Field label="Price (BDT)" required>
              <input
                className={`${inputCls} ${errors.price ? "border-rose-300" : ""}`}
                type="number" min="0" placeholder="149999"
                value={form.price} onChange={(e) => set("price", e.target.value)}
              />
              {err("price")}
            </Field>
            <Field label="Sale price (BDT)">
              <input className={inputCls} type="number" min="0" placeholder="139999"
                value={form.salePrice} onChange={(e) => set("salePrice", e.target.value)} />
            </Field>
            <Field label="Discount %">
              <div className="relative">
                <input
                  className={`${inputCls} bg-zinc-100 text-zinc-500 cursor-not-allowed`}
                  readOnly
                  value={discountPercent ? `${discountPercent}%` : ""}
                  placeholder="Auto-calculated"
                />
                {discountPercent && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                    SAVE
                  </span>
                )}
              </div>
            </Field>
          </div>
        </div>

        {/* ── Inventory ── */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-6">
          <SectionHeader icon="🏷️" title="Inventory & barcode" />
          <div className="grid grid-cols-3 gap-4">
            <Field label="SKU" required>
              <input
                className={`${inputCls} ${errors.sku ? "border-rose-300" : ""}`}
                placeholder="SAM-S24U-512-BLK"
                value={form.sku} onChange={(e) => set("sku", e.target.value)}
              />
              {err("sku")}
            </Field>
            <Field label="Barcode (EAN-13)">
              <input className={inputCls} placeholder="8806094878530" maxLength={13}
                value={form.barcode} onChange={(e) => set("barcode", e.target.value)} />
            </Field>
            <Field label="Barcode type">
              <div className="relative">
                <select className={selectCls} value={form.barcodeType}
                  onChange={(e) => set("barcodeType", e.target.value)}>
                  {BARCODE_TYPES.map((b) => <option key={b}>{b}</option>)}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">▾</span>
              </div>
            </Field>
            <Field label="Stock quantity" required>
              <input
                className={`${inputCls} ${errors.stock ? "border-rose-300" : ""}`}
                type="number" min="0" placeholder="50"
                value={form.stock} onChange={(e) => set("stock", e.target.value)}
              />
              {err("stock")}
            </Field>
            <Field label="Low stock alert at">
              <input className={inputCls} type="number" min="0" placeholder="10"
                value={form.lowStock} onChange={(e) => set("lowStock", e.target.value)} />
            </Field>
            <Field label="Warehouse">
              <div className="relative">
                <select className={selectCls} value={form.warehouse}
                  onChange={(e) => set("warehouse", e.target.value)}>
                  {WAREHOUSES.map((w) => <option key={w}>{w}</option>)}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">▾</span>
              </div>
            </Field>
          </div>
        </div>

        {/* ── Variants ── */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-6">
          <SectionHeader icon="🎨" title="Variants" />
          <div className="grid grid-cols-[2fr_1.5fr_1.5fr_1fr_36px] gap-2 mb-2 px-1">
            {["Color", "Storage / Size", "SKU", "Stock", ""].map((h, i) => (
              <span key={i} className="text-xs text-zinc-400 font-medium">{h}</span>
            ))}
          </div>
          <div className="space-y-2">
            {variants.map((v) => (
              <div key={v.id} className="grid grid-cols-[2fr_1.5fr_1.5fr_1fr_36px] gap-2 items-center">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={v.colorHex}
                    onChange={(e) => updateVariant(v.id, "colorHex", e.target.value)}
                    className="w-8 h-8 rounded-lg border border-zinc-200 cursor-pointer p-0.5 bg-white flex-shrink-0"
                    title="Pick color"
                  />
                  <input
                    className={inputCls}
                    placeholder="Color name"
                    value={v.color}
                    onChange={(e) => updateVariant(v.id, "color", e.target.value)}
                  />
                </div>
                <input className={inputCls} placeholder="512GB / 45mm" value={v.storage}
                  onChange={(e) => updateVariant(v.id, "storage", e.target.value)} />
                <input className={inputCls} placeholder="SKU-VAR" value={v.sku}
                  onChange={(e) => updateVariant(v.id, "sku", e.target.value)} />
                <input className={inputCls} type="number" min="0" placeholder="0" value={v.stock}
                  onChange={(e) => updateVariant(v.id, "stock", e.target.value)} />
                <button
                  type="button"
                  onClick={() => removeVariant(v.id)}
                  className="w-9 h-9 flex items-center justify-center border border-zinc-200 rounded-lg text-zinc-400 hover:border-rose-200 hover:text-rose-500 hover:bg-rose-50 transition-all"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addVariant}
            className="mt-3 w-full flex items-center justify-center gap-2 py-2 text-sm text-zinc-500 border border-dashed border-zinc-300 rounded-xl hover:border-zinc-500 hover:text-zinc-700 hover:bg-zinc-50 transition-all"
          >
            + Add variant
          </button>
        </div>

        {/* ── Physical Details ── */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-6">
          <SectionHeader icon="📐" title="Physical details" />
          <div className="grid grid-cols-3 gap-4">
            <Field label="Weight">
              <input className={inputCls} type="number" min="0" placeholder="232"
                value={form.weight} onChange={(e) => set("weight", e.target.value)} />
            </Field>
            <Field label="Weight unit">
              <div className="relative">
                <select className={selectCls} value={form.weightUnit}
                  onChange={(e) => set("weightUnit", e.target.value)}>
                  {WEIGHT_UNITS.map((u) => <option key={u}>{u}</option>)}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">▾</span>
              </div>
            </Field>
            <div />
            <Field label="Height (mm)">
              <input className={inputCls} type="number" min="0" step="0.1" placeholder="162.3"
                value={form.dimH} onChange={(e) => set("dimH", e.target.value)} />
            </Field>
            <Field label="Width (mm)">
              <input className={inputCls} type="number" min="0" step="0.1" placeholder="79.0"
                value={form.dimW} onChange={(e) => set("dimW", e.target.value)} />
            </Field>
            <Field label="Depth (mm)">
              <input className={inputCls} type="number" min="0" step="0.1" placeholder="8.6"
                value={form.dimD} onChange={(e) => set("dimD", e.target.value)} />
            </Field>
          </div>
        </div>

        {/* ── Specifications ── */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-6">
          <SectionHeader icon="⚙️" title="Specifications" />
          <div className="grid grid-cols-2 gap-4">
            {[
              ["specDisplay",      "Display",          "6.8-inch QHD+ AMOLED, 120Hz"],
              ["specProcessor",    "Processor",        "Snapdragon 8 Gen 3"],
              ["specRam",          "RAM",              "12GB"],
              ["specStorage",      "Storage",          "512GB UFS 4.0"],
              ["specBattery",      "Battery",          "5000mAh, 45W Fast Charging"],
              ["specOs",           "Operating system", "Android 14"],
              ["specConnectivity", "Connectivity",     "Wi-Fi 7, Bluetooth 5.3, NFC"],
              ["specWater",        "Water resistance", "IP68"],
            ].map(([key, label, placeholder]) => (
              <Field key={key} label={label}>
                <input className={inputCls} placeholder={placeholder} value={form[key]}
                  onChange={(e) => set(key, e.target.value)} />
              </Field>
            ))}
            <Field label="Additional specs (key: value, one per line)" className="col-span-2">
              <textarea
                className={`${inputCls} resize-y min-h-[88px]`}
                placeholder={"rearCamera: 200MP + 10MP\nfrontCamera: 12MP\nnetwork: 5G / 4G LTE"}
                value={form.specExtra}
                onChange={(e) => set("specExtra", e.target.value)}
              />
            </Field>
          </div>
        </div>

        {/* ── Warranty & Origin ── */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-6">
          <SectionHeader icon="🛡️" title="Warranty & origin" />
          <div className="grid grid-cols-3 gap-4">
            <Field label="Warranty duration">
              <input className={inputCls} type="number" min="0" placeholder="12"
                value={form.warrantyDuration} onChange={(e) => set("warrantyDuration", e.target.value)} />
            </Field>
            <Field label="Unit">
              <div className="relative">
                <select className={selectCls} value={form.warrantyUnit}
                  onChange={(e) => set("warrantyUnit", e.target.value)}>
                  {WARRANTY_UNITS.map((u) => <option key={u}>{u}</option>)}
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">▾</span>
              </div>
            </Field>
            <Field label="Warranty type">
              <input className={inputCls} placeholder="Official Brand Warranty"
                value={form.warrantyType} onChange={(e) => set("warrantyType", e.target.value)} />
            </Field>
            <Field label="Made in">
              <input className={inputCls} placeholder="South Korea"
                value={form.madeIn} onChange={(e) => set("madeIn", e.target.value)} />
            </Field>
            <Field label="Thumbnail URL">
              <input className={inputCls} placeholder="https://..." type="url"
                value={form.thumbnail} onChange={(e) => set("thumbnail", e.target.value)} />
            </Field>
            <Field label="Rating (0–5)">
              <input className={inputCls} type="number" min="0" max="5" step="0.1" placeholder="4.8"
                value={form.rating} onChange={(e) => set("rating", e.target.value)} />
            </Field>
          </div>
        </div>

        {/* ── Action Buttons ── */}
        <div className="bg-white rounded-2xl border border-zinc-100 p-5 flex items-center justify-between">
          <p className="text-xs text-zinc-400">
            Fields marked <span className="text-rose-400 font-medium">*</span> are required
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              disabled={loading}
              className="px-5 py-2.5 text-sm font-medium text-zinc-600 border border-zinc-200 rounded-xl hover:bg-zinc-100 active:scale-95 transition-all disabled:opacity-50"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-xl hover:bg-zinc-700 active:scale-95 transition-all disabled:opacity-60 flex items-center gap-2 min-w-[140px] justify-center"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                  </svg>
                  Adding…
                </>
              ) : (
                "Add Product →"
              )}
            </button>
          </div>
        </div>

        <div className="pb-6" />
      </form>

      {/* ── Toast ── */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium shadow-lg animate-fade-in
            ${toast.type === "error"
              ? "bg-white border-rose-200 text-rose-600"
              : "bg-white border-emerald-200 text-emerald-700"
            }`}
        >
          <span>{toast.type === "error" ? "⚠️" : "✓"}</span>
          {toast.msg}
        </div>
      )}
    </div>
  );
}