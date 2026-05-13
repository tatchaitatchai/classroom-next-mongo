"use client";
import { useState } from "react";
import type { LayoutProps } from "./types";

export default function MagazineLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--t-bg)] text-[var(--t-text)] font-sans">
      {/* Magazine Header */}
      <header className="bg-[var(--t-bg-card)] border-b border-[var(--t-border)]">
        <div className="max-w-6xl mx-auto px-8 py-6 flex items-end justify-between">
          <div>
            <div className="text-xs font-bold tracking-[0.3em] text-[var(--t-accent)] uppercase mb-2">The</div>
            <h1 className="text-5xl font-black tracking-tighter text-[var(--t-text)] leading-none">PRODUCT</h1>
            <div className="text-xs font-bold tracking-[0.3em] text-[var(--t-text-muted)] uppercase mt-1">CATALOGUE</div>
          </div>
          <div className="flex items-center gap-4">
            {success && (
              <span className="text-xs font-semibold text-[var(--t-accent)] border border-[var(--t-accent)]/40 px-3 py-1 rounded-full">
                {success}
              </span>
            )}
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-[var(--t-primary)] hover:opacity-90 text-white font-bold text-sm px-5 py-2.5 rounded-full transition-opacity"
            >
              {showForm ? "✕ ปิด" : "+ เพิ่มสินค้า"}
            </button>
          </div>
        </div>
        {/* Sub-nav */}
        <div className="border-t border-[var(--t-border)]">
          <div className="max-w-6xl mx-auto px-8 py-2 flex items-center gap-6 text-xs font-semibold text-[var(--t-text-muted)] tracking-wider uppercase">
            <span className="text-[var(--t-primary)]">สินค้าทั้งหมด</span>
            <span>·</span>
            <span>{products.length} รายการ</span>
            <span>·</span>
            <span>MongoDB Atlas</span>
          </div>
        </div>
      </header>

      {/* Collapsible Add Form */}
      {showForm && (
        <div className="border-b border-[var(--t-border)] bg-[var(--t-bg-form)]">
          <div className="max-w-6xl mx-auto px-8 py-6">
            <form onSubmit={(e) => { onAdd(e); setShowForm(false); }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 items-end">
              {[
                { label: "ชื่อสินค้า *", key: "name" as const, type: "text", placeholder: "ชื่อสินค้า" },
                { label: "ราคา *", key: "price" as const, type: "number", placeholder: "0" },
                { label: "หมวดหมู่", key: "category" as const, type: "text", placeholder: "Category" },
                { label: "สต็อก", key: "stock" as const, type: "number", placeholder: "0" },
                { label: "รายละเอียด", key: "description" as const, type: "text", placeholder: "Details" },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-bold text-[var(--t-text-muted)] uppercase tracking-wider mb-1">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                    className="w-full bg-[var(--t-input-bg)] border-b-2 border-[var(--t-border)] focus:border-[var(--t-primary)] px-0 py-2 text-sm text-[var(--t-text)] outline-none transition-colors"
                  />
                </div>
              ))}
              <button type="submit" disabled={submitting}
                className="col-span-2 sm:col-span-3 lg:col-span-5 mt-2 bg-[var(--t-primary)] hover:opacity-90 disabled:opacity-50 text-white font-bold text-sm py-2.5 rounded-full transition-opacity">
                {submitting ? "กำลังเพิ่ม..." : "เพิ่มสินค้า"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Product Grid — Magazine style */}
      <main className="max-w-6xl mx-auto px-8 py-8">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-[var(--t-border)]">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-[var(--t-bg-card)] p-5 animate-pulse space-y-3">
                <div className="h-3 bg-[var(--t-border)] rounded w-2/3" />
                <div className="h-2 bg-[var(--t-border)] rounded w-full" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 text-[var(--t-text-muted)]">
            <p className="text-6xl mb-4">◻</p>
            <p className="text-lg font-bold tracking-wider uppercase">ไม่มีสินค้า</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-[var(--t-border)]">
            {products.map((p, idx) => (
              <div
                key={p._id}
                className={`group bg-[var(--t-bg-card)] p-5 hover:bg-[var(--t-bg-form)] transition-colors cursor-pointer flex flex-col gap-2 ${
                  idx === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                onClick={() => onOpenEdit(p)}
              >
                <div className="flex items-center justify-between gap-2">
                  {p.category && (
                    <span className="text-[0.65rem] font-black tracking-[0.2em] uppercase text-[var(--t-accent)]">
                      {p.category}
                    </span>
                  )}
                  <span className={`ml-auto text-xs font-bold ${p.stock > 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {p.stock > 0 ? "IN STOCK" : "OUT"}
                  </span>
                </div>
                <h3 className={`font-black text-[var(--t-text)] leading-tight ${idx === 0 ? "text-2xl" : "text-sm"}`}>
                  {p.name}
                </h3>
                {p.description && (
                  <p className="text-xs text-[var(--t-text-muted)] leading-relaxed line-clamp-2">{p.description}</p>
                )}
                <div className="mt-auto pt-3 border-t border-[var(--t-border)]">
                  <span className={`font-black text-[var(--t-price-color)] ${idx === 0 ? "text-3xl" : "text-lg"}`}>
                    ฿{p.price.toLocaleString()}
                  </span>
                </div>
                <span className="text-[0.6rem] text-[var(--t-text-muted)] group-hover:text-[var(--t-primary)] transition-colors">
                  คลิกเพื่อแก้ไข →
                </span>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] w-full max-w-lg p-8 border border-[var(--t-border)]">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="text-xs font-black tracking-[0.3em] text-[var(--t-accent)] uppercase mb-1">Edit</div>
                <h2 className="text-2xl font-black text-[var(--t-text)]">{editTarget.name}</h2>
              </div>
              <button onClick={onCloseEdit} className="text-[var(--t-text-muted)] hover:text-[var(--t-text)] text-2xl">&times;</button>
            </div>
            <form onSubmit={onEditSubmit} className="space-y-4">
              {[
                { label: "ชื่อสินค้า *", key: "name" as const, type: "text" },
                { label: "ราคา (บาท) *", key: "price" as const, type: "number" },
                { label: "หมวดหมู่", key: "category" as const, type: "text" },
                { label: "สต็อก", key: "stock" as const, type: "number" },
                { label: "รายละเอียด", key: "description" as const, type: "text" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-xs font-black tracking-wider uppercase text-[var(--t-text-muted)] mb-1">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="w-full bg-transparent border-b-2 border-[var(--t-border)] focus:border-[var(--t-primary)] px-0 py-2 text-sm text-[var(--t-text)] outline-none transition-colors"
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-4">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-[var(--t-primary)] text-white font-bold text-sm py-2.5 rounded-full disabled:opacity-50">
                  {submitting ? "กำลังบันทึก..." : "บันทึก"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border-2 border-[var(--t-border)] text-[var(--t-text-muted)] font-bold text-sm py-2.5 rounded-full hover:border-[var(--t-text-muted)] transition-colors">
                  ยกเลิก
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
