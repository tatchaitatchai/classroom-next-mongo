"use client";
import { useState } from "react";
import type { LayoutProps } from "./types";

export default function HeroLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  const [showForm, setShowForm] = useState(false);
  const totalValue = products.reduce((s, p) => s + p.price * (p.stock || 0), 0);

  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-sans">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--t-bg)] via-[var(--t-bg-form)] to-[var(--t-bg-card)] border-b border-[var(--t-border)]">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[var(--t-primary)]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-[var(--t-accent)]/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-8 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-[var(--t-accent)]/20 border border-[var(--t-accent)]/30 text-[var(--t-accent)] text-xs font-bold px-3 py-1 rounded-full mb-4 tracking-wider">
                ✦ ROYAL COLLECTION
              </div>
              <h1 className="text-5xl font-black text-[var(--t-text)] leading-none tracking-tight">
                Product<br />
                <span className="text-[var(--t-accent)]">Catalogue</span>
              </h1>
              <p className="text-[var(--t-text-muted)] mt-3 text-sm leading-relaxed max-w-sm">
                จัดการสินค้าของคุณด้วยระบบ MongoDB Atlas พร้อม Next.js Framework
              </p>
              <div className="flex items-center gap-6 mt-6">
                <div>
                  <p className="text-3xl font-black text-[var(--t-text)]">{products.length}</p>
                  <p className="text-xs text-[var(--t-text-muted)] font-medium">สินค้าทั้งหมด</p>
                </div>
                <div className="w-px h-10 bg-[var(--t-border)]" />
                <div>
                  <p className="text-3xl font-black text-[var(--t-accent)]">฿{totalValue.toLocaleString()}</p>
                  <p className="text-xs text-[var(--t-text-muted)] font-medium">มูลค่าสต็อกรวม</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setShowForm(!showForm)}
                className="bg-[var(--t-accent)] hover:opacity-90 text-[var(--t-bg)] font-black text-sm px-8 py-3 rounded-full transition-opacity shadow-lg shadow-[var(--t-accent)]/30"
              >
                {showForm ? "✕ ปิดฟอร์ม" : "✦ เพิ่มสินค้า"}
              </button>
              {success && (
                <span className="text-xs text-center font-semibold text-[var(--t-accent)] border border-[var(--t-accent)]/30 bg-[var(--t-accent)]/10 px-4 py-1.5 rounded-full">
                  {success}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Add Form */}
      {showForm && (
        <section className="bg-[var(--t-bg-form)] border-b border-[var(--t-border)]">
          <div className="max-w-6xl mx-auto px-8 py-8">
            <form onSubmit={(e) => { onAdd(e); setShowForm(false); }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-end">
              {[
                { label: "ชื่อสินค้า *", key: "name" as const, type: "text", placeholder: "ชื่อสินค้า" },
                { label: "ราคา (บาท) *", key: "price" as const, type: "number", placeholder: "0" },
                { label: "หมวดหมู่", key: "category" as const, type: "text", placeholder: "Category" },
                { label: "สต็อก", key: "stock" as const, type: "number", placeholder: "0" },
                { label: "รายละเอียด", key: "description" as const, type: "text", placeholder: "Details" },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-bold text-[var(--t-text-muted)] mb-1.5 tracking-wide">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                    className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-xl px-3 py-2.5 text-sm text-[var(--t-text)] placeholder-[var(--t-text-muted)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--t-accent)]/30"
                  />
                </div>
              ))}
              <button type="submit" disabled={submitting}
                className="bg-[var(--t-accent)] hover:opacity-90 disabled:opacity-50 text-[var(--t-bg)] font-black text-sm py-2.5 rounded-xl transition-opacity">
                {submitting ? "..." : "เพิ่ม ✦"}
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Products Grid */}
      <main className="max-w-6xl mx-auto px-8 py-10">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-[var(--t-bg-card)] rounded-2xl border border-[var(--t-border)] p-5 animate-pulse space-y-3">
                <div className="h-4 bg-[var(--t-border)] rounded w-2/3" />
                <div className="h-3 bg-[var(--t-border)] rounded w-full" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24 text-[var(--t-text-muted)]">
            <p className="text-4xl mb-3">✦</p>
            <p className="text-sm font-medium">ยังไม่มีสินค้า</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((p) => (
              <div
                key={p._id}
                className="group bg-[var(--t-bg-card)] rounded-2xl border border-[var(--t-border)] hover:border-[var(--t-accent)]/40 hover:shadow-xl hover:shadow-[var(--t-accent)]/10 hover:-translate-y-1 transition-all duration-200 p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between">
                  {p.category ? (
                    <span className="text-xs bg-[var(--t-badge-bg)] text-[var(--t-badge-text)] font-bold px-2 py-0.5 rounded-full tracking-wide">
                      {p.category}
                    </span>
                  ) : <span />}
                  <span className={`text-xs font-bold ${p.stock > 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {p.stock > 0 ? "●" : "○"}
                  </span>
                </div>
                <h3 className="font-extrabold text-[var(--t-text)] text-sm leading-tight">{p.name}</h3>
                {p.description && (
                  <p className="text-xs text-[var(--t-text-muted)] leading-relaxed line-clamp-2">{p.description}</p>
                )}
                <div className="mt-auto pt-3 border-t border-[var(--t-border)] flex items-end justify-between">
                  <span className="text-xl font-black text-[var(--t-price-color)]">฿{p.price.toLocaleString()}</span>
                  <span className="text-xs text-[var(--t-text-muted)]">{p.stock} ชิ้น</span>
                </div>
                <button
                  onClick={() => onOpenEdit(p)}
                  className="w-full text-xs font-bold text-[var(--t-accent)] border border-[var(--t-accent)]/30 hover:bg-[var(--t-accent)]/10 rounded-xl py-1.5 transition-colors"
                >
                  แก้ไข
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] rounded-3xl shadow-2xl w-full max-w-md p-7 border border-[var(--t-border)]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-[var(--t-accent)] font-bold tracking-wider mb-0.5">✦ EDIT</p>
                <h2 className="text-base font-extrabold text-[var(--t-text)]">{editTarget.name}</h2>
              </div>
              <button onClick={onCloseEdit} className="text-[var(--t-text-muted)] text-2xl">&times;</button>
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
                  <label className="block text-xs font-bold text-[var(--t-text-muted)] mb-1.5">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-xl px-3 py-2 text-sm text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-accent)]/30"
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-[var(--t-accent)] hover:opacity-90 text-[var(--t-bg)] font-black text-sm py-2.5 rounded-xl disabled:opacity-50">
                  {submitting ? "กำลังบันทึก..." : "บันทึก ✦"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border border-[var(--t-border)] text-[var(--t-text-muted)] font-medium text-sm py-2.5 rounded-xl hover:bg-[var(--t-bg-form)] transition-colors">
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
