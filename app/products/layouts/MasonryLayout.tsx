"use client";
import type { LayoutProps } from "./types";

export default function MasonryLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-sans">
      {/* Header */}
      <header className="bg-[var(--t-primary)] text-white px-8 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🌿</div>
            <div>
              <h1 className="text-2xl font-black">Product Garden</h1>
              <p className="text-white/70 text-xs mt-0.5">สินค้าจาก MongoDB · {products.length} รายการ</p>
            </div>
          </div>
          {success && (
            <span className="bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full border border-white/30">
              {success}
            </span>
          )}
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
        {/* Add Form — Left panel */}
        <aside className="lg:w-72 shrink-0">
          <div className="bg-[var(--t-bg-form)] rounded-3xl p-6 border border-[var(--t-border)] shadow-sm sticky top-6">
            <h2 className="text-sm font-extrabold text-[var(--t-text)] mb-4 flex items-center gap-2">
              <span className="w-5 h-5 bg-[var(--t-accent)] rounded-full flex items-center justify-center text-white text-xs">+</span>
              เพิ่มสินค้าใหม่
            </h2>
            <form onSubmit={onAdd} className="space-y-3">
              {[
                { label: "ชื่อสินค้า *", key: "name" as const, type: "text", placeholder: "ชื่อสินค้า" },
                { label: "ราคา (บาท) *", key: "price" as const, type: "number", placeholder: "0" },
                { label: "หมวดหมู่", key: "category" as const, type: "text", placeholder: "หมวดหมู่" },
                { label: "สต็อก", key: "stock" as const, type: "number", placeholder: "0" },
                { label: "รายละเอียด", key: "description" as const, type: "text", placeholder: "รายละเอียด" },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-bold text-[var(--t-text)] mb-1">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                    className="w-full bg-white border border-[var(--t-border)] rounded-xl px-3 py-2 text-sm text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
                  />
                </div>
              ))}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[var(--t-primary)] hover:bg-[var(--t-primary-hover)] disabled:opacity-50 text-white font-bold text-sm py-2.5 rounded-2xl transition-colors mt-2 shadow-md"
              >
                {submitting ? "กำลังเพิ่ม..." : "เพิ่มสินค้า 🌱"}
              </button>
            </form>
          </div>
        </aside>

        {/* Masonry Grid */}
        <main className="flex-1">
          {loading ? (
            <div className="columns-2 lg:columns-3 gap-4 space-y-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="break-inside-avoid bg-white rounded-3xl border border-[var(--t-border)] p-5 animate-pulse space-y-3"
                  style={{ height: `${120 + (i % 3) * 40}px` }}>
                  <div className="h-4 bg-[var(--t-border)] rounded w-2/3" />
                  <div className="h-3 bg-[var(--t-border)] rounded w-full" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24 text-[var(--t-text-muted)]">
              <p className="text-5xl mb-3">🌾</p>
              <p className="text-lg font-bold text-[var(--t-text)]">ยังไม่มีสินค้า</p>
            </div>
          ) : (
            <div className="columns-2 lg:columns-3 gap-4">
              {products.map((p) => (
                <div
                  key={p._id}
                  className="break-inside-avoid mb-4 bg-[var(--t-bg-card)] rounded-3xl border border-[var(--t-border)] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 p-5 flex flex-col gap-2 group"
                >
                  {p.category && (
                    <span className="self-start text-xs font-extrabold text-[var(--t-accent)] bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      {p.category}
                    </span>
                  )}
                  <h3 className="font-extrabold text-[var(--t-text)] text-sm leading-tight">{p.name}</h3>
                  {p.description && (
                    <p className="text-xs text-[var(--t-text-muted)] leading-relaxed">{p.description}</p>
                  )}
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--t-border)] mt-1">
                    <span className="text-lg font-black text-[var(--t-price-color)]">
                      ฿{p.price.toLocaleString()}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      p.stock > 0 ? "bg-[var(--t-primary)]/10 text-[var(--t-primary)]" : "bg-red-50 text-red-500"
                    }`}>
                      {p.stock > 0 ? `${p.stock} คงเหลือ` : "หมด"}
                    </span>
                  </div>
                  <button
                    onClick={() => onOpenEdit(p)}
                    className="text-xs text-[var(--t-text-muted)] hover:text-[var(--t-primary)] hover:bg-[var(--t-primary)]/5 border border-[var(--t-border)] rounded-xl py-1.5 transition-colors"
                  >
                    แก้ไข
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] rounded-3xl shadow-2xl w-full max-w-md p-6 border border-[var(--t-border)]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-extrabold text-[var(--t-text)]">แก้ไขสินค้า 🌿</h2>
              <button onClick={onCloseEdit} className="text-[var(--t-text-muted)] text-2xl">&times;</button>
            </div>
            <form onSubmit={onEditSubmit} className="space-y-3">
              {[
                { label: "ชื่อสินค้า *", key: "name" as const, type: "text" },
                { label: "ราคา *", key: "price" as const, type: "number" },
                { label: "หมวดหมู่", key: "category" as const, type: "text" },
                { label: "สต็อก", key: "stock" as const, type: "number" },
                { label: "รายละเอียด", key: "description" as const, type: "text" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-xs font-bold text-[var(--t-text)] mb-1">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="w-full bg-white border border-[var(--t-border)] rounded-xl px-3 py-2 text-sm text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-[var(--t-primary)] text-white font-bold text-sm py-2.5 rounded-2xl disabled:opacity-50">
                  {submitting ? "กำลังบันทึก..." : "บันทึก"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border border-[var(--t-border)] text-[var(--t-text-muted)] font-bold text-sm py-2.5 rounded-2xl hover:bg-[var(--t-bg-form)] transition-colors">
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
