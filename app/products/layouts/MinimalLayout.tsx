"use client";
import type { LayoutProps } from "./types";

export default function MinimalLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-sans">
      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-block w-10 h-10 rounded-full bg-gradient-to-br from-[var(--t-primary)] to-[var(--t-accent)] mb-4" />
          <h1 className="text-3xl font-black text-[var(--t-text)] tracking-tight">สินค้า</h1>
          <p className="text-sm text-[var(--t-text-muted)] mt-2">
            {products.length} รายการ · Sakura Theme
          </p>
          {success && (
            <p className="mt-3 text-sm font-medium text-[var(--t-primary)]">{success}</p>
          )}
        </div>

        {/* Add Form */}
        <div className="bg-[var(--t-bg-form)] rounded-3xl border border-[var(--t-border)] p-6 mb-8">
          <h2 className="text-sm font-bold text-[var(--t-text)] mb-4">เพิ่มสินค้าใหม่</h2>
          <form onSubmit={onAdd} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <input
                  required
                  placeholder="ชื่อสินค้า *"
                  value={form.name}
                  onChange={(e) => onFormChange({ ...form, name: e.target.value })}
                  className="w-full bg-white rounded-2xl border border-[var(--t-border)] px-4 py-2.5 text-sm text-[var(--t-text)] placeholder-[var(--t-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
                />
              </div>
              <input
                required
                type="number"
                min="0"
                placeholder="ราคา (บาท) *"
                value={form.price}
                onChange={(e) => onFormChange({ ...form, price: e.target.value })}
                className="bg-white rounded-2xl border border-[var(--t-border)] px-4 py-2.5 text-sm text-[var(--t-text)] placeholder-[var(--t-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
              />
              <input
                placeholder="หมวดหมู่"
                value={form.category}
                onChange={(e) => onFormChange({ ...form, category: e.target.value })}
                className="bg-white rounded-2xl border border-[var(--t-border)] px-4 py-2.5 text-sm text-[var(--t-text)] placeholder-[var(--t-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
              />
              <input
                type="number"
                min="0"
                placeholder="สต็อก"
                value={form.stock}
                onChange={(e) => onFormChange({ ...form, stock: e.target.value })}
                className="bg-white rounded-2xl border border-[var(--t-border)] px-4 py-2.5 text-sm text-[var(--t-text)] placeholder-[var(--t-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
              />
              <input
                placeholder="รายละเอียด"
                value={form.description}
                onChange={(e) => onFormChange({ ...form, description: e.target.value })}
                className="col-span-2 bg-white rounded-2xl border border-[var(--t-border)] px-4 py-2.5 text-sm text-[var(--t-text)] placeholder-[var(--t-text-muted)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-[var(--t-primary)] to-[var(--t-accent)] hover:opacity-90 disabled:opacity-50 text-white font-bold text-sm py-3 rounded-2xl transition-opacity"
            >
              {submitting ? "กำลังเพิ่ม..." : "เพิ่มสินค้า 🌸"}
            </button>
          </form>
        </div>

        {/* Product list — minimal single column */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="bg-[var(--t-bg-card)] rounded-3xl border border-[var(--t-border)] p-5 animate-pulse flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[var(--t-border)] shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-[var(--t-border)] rounded w-1/2" />
                  <div className="h-2 bg-[var(--t-border)] rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 text-[var(--t-text-muted)]">
            <p className="text-4xl mb-3">🌸</p>
            <p className="text-sm font-medium">ยังไม่มีสินค้า</p>
          </div>
        ) : (
          <div className="space-y-3">
            {products.map((p) => (
              <div
                key={p._id}
                className="group bg-[var(--t-bg-card)] rounded-3xl border border-[var(--t-border)] hover:border-[var(--t-primary)]/40 hover:shadow-lg transition-all duration-200 p-5 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--t-primary)]/10 to-[var(--t-accent)]/10 border border-[var(--t-border)] flex items-center justify-center text-lg shrink-0">
                  🛍
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-[var(--t-text)] text-sm truncate">{p.name}</h3>
                    {p.category && (
                      <span className="shrink-0 text-xs bg-[var(--t-badge-bg)] text-[var(--t-badge-text)] font-semibold px-2 py-0.5 rounded-full">
                        {p.category}
                      </span>
                    )}
                  </div>
                  {p.description && (
                    <p className="text-xs text-[var(--t-text-muted)] truncate">{p.description}</p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <p className="text-base font-extrabold text-[var(--t-price-color)]">฿{p.price.toLocaleString()}</p>
                  <p className={`text-xs font-medium ${p.stock > 0 ? "text-emerald-500" : "text-red-400"}`}>
                    {p.stock > 0 ? `${p.stock} ชิ้น` : "หมด"}
                  </p>
                </div>
                <button
                  onClick={() => onOpenEdit(p)}
                  className="shrink-0 w-8 h-8 rounded-xl bg-[var(--t-bg-form)] border border-[var(--t-border)] text-[var(--t-text-muted)] hover:text-[var(--t-primary)] hover:border-[var(--t-primary)] text-xs flex items-center justify-center transition-colors"
                >
                  ✏
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 border border-[var(--t-border)]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-[var(--t-text)]">แก้ไขสินค้า 🌸</h2>
              <button onClick={onCloseEdit} className="text-[var(--t-text-muted)] text-xl">&times;</button>
            </div>
            <form onSubmit={onEditSubmit} className="space-y-3">
              {[
                { key: "name" as const, type: "text", placeholder: "ชื่อสินค้า *", required: true },
                { key: "price" as const, type: "number", placeholder: "ราคา (บาท) *", required: true },
                { key: "category" as const, type: "text", placeholder: "หมวดหมู่", required: false },
                { key: "stock" as const, type: "number", placeholder: "สต็อก", required: false },
                { key: "description" as const, type: "text", placeholder: "รายละเอียด", required: false },
              ].map(({ key, type, placeholder, required }) => (
                <input
                  key={key}
                  type={type}
                  required={required}
                  min={type === "number" ? "0" : undefined}
                  placeholder={placeholder}
                  value={editForm[key]}
                  onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                  className="w-full bg-[var(--t-bg-form)] rounded-2xl border border-[var(--t-border)] px-4 py-2.5 text-sm text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
                />
              ))}
              <div className="flex gap-3 pt-1">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-gradient-to-r from-[var(--t-primary)] to-[var(--t-accent)] text-white font-bold text-sm py-2.5 rounded-2xl disabled:opacity-50">
                  {submitting ? "กำลังบันทึก..." : "บันทึก"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border border-[var(--t-border)] text-[var(--t-text-muted)] font-medium text-sm py-2.5 rounded-2xl hover:bg-[var(--t-bg-form)] transition-colors">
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
