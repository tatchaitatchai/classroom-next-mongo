"use client";
import type { LayoutProps } from "./types";

export default function SidebarLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-sans flex flex-col">
      {/* Top bar */}
      <header className="bg-gradient-to-r from-[var(--t-primary)] to-[var(--t-accent)] text-white px-8 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-lg">🛍</div>
          <span className="text-lg font-bold tracking-tight">Product Manager</span>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="bg-white/10 px-3 py-1 rounded-full">{products.length} รายการ</span>
          {success && (
            <span className="bg-white/20 border border-white/30 px-3 py-1 rounded-full text-xs animate-pulse">
              {success}
            </span>
          )}
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full gap-0">
        {/* Sidebar — Add Form */}
        <aside className="w-80 shrink-0 bg-[var(--t-bg-form)] border-r border-[var(--t-border)] p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-base font-bold text-[var(--t-text)] mb-1">เพิ่มสินค้าใหม่</h2>
            <p className="text-xs text-[var(--t-text-muted)]">กรอกข้อมูลสินค้าด้านล่าง</p>
          </div>
          <form onSubmit={onAdd} className="flex flex-col gap-4">
            {[
              { label: "ชื่อสินค้า *", key: "name" as const, type: "text", placeholder: "เช่น iPhone 15" },
              { label: "ราคา (บาท) *", key: "price" as const, type: "number", placeholder: "0" },
              { label: "หมวดหมู่", key: "category" as const, type: "text", placeholder: "Electronics" },
              { label: "สต็อก", key: "stock" as const, type: "number", placeholder: "0" },
              { label: "รายละเอียด", key: "description" as const, type: "text", placeholder: "รายละเอียดสินค้า" },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-[var(--t-text)] mb-1">{label}</label>
                <input
                  type={type}
                  required={label.endsWith("*")}
                  min={type === "number" ? "0" : undefined}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                  className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-lg px-3 py-2 text-sm text-[var(--t-text)] placeholder-[var(--t-text-muted)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/40"
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full bg-gradient-to-r from-[var(--t-primary)] to-[var(--t-accent)] hover:opacity-90 disabled:opacity-50 text-white text-sm font-semibold py-2.5 rounded-xl transition-opacity shadow-md"
            >
              {submitting ? "กำลังเพิ่ม..." : "➕ เพิ่มสินค้า"}
            </button>
          </form>

          {/* Theme info footer */}
          <div className="mt-auto pt-4 border-t border-[var(--t-border)]">
            <p className="text-xs text-[var(--t-text-muted)] text-center">Aurora Theme · Sidebar Layout</p>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 overflow-auto">
          <h1 className="text-2xl font-extrabold text-[var(--t-text)] mb-6">สินค้าทั้งหมด</h1>
          {loading ? (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-[var(--t-bg-card)] rounded-2xl border border-[var(--t-border)] p-5 animate-pulse space-y-3">
                  <div className="h-4 bg-[var(--t-border)] rounded w-2/3" />
                  <div className="h-3 bg-[var(--t-border)] rounded w-full" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24 text-[var(--t-text-muted)]">
              <p className="text-5xl mb-3">📦</p>
              <p className="text-lg font-medium">ยังไม่มีสินค้า</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              {products.map((p) => (
                <div
                  key={p._id}
                  className="group bg-[var(--t-bg-card)] rounded-2xl border border-[var(--t-border)] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-[var(--t-text)] text-sm leading-tight">{p.name}</h3>
                    {p.category && (
                      <span className="shrink-0 text-xs bg-[var(--t-badge-bg)] text-[var(--t-badge-text)] font-semibold px-2 py-0.5 rounded-full">
                        {p.category}
                      </span>
                    )}
                  </div>
                  {p.description && (
                    <p className="text-xs text-[var(--t-text-muted)] leading-relaxed line-clamp-2">{p.description}</p>
                  )}
                  <div className="mt-auto pt-3 border-t border-[var(--t-border)] flex items-end justify-between">
                    <span className="text-xl font-extrabold text-[var(--t-price-color)]">
                      ฿{p.price.toLocaleString()}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      p.stock > 0 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
                    }`}>
                      {p.stock > 0 ? `${p.stock} ชิ้น` : "หมด"}
                    </span>
                  </div>
                  <button
                    onClick={() => onOpenEdit(p)}
                    className="w-full text-xs text-[var(--t-text-muted)] hover:text-[var(--t-primary)] border border-[var(--t-border)] hover:border-[var(--t-primary)] hover:bg-[var(--t-badge-bg)] rounded-lg py-1.5 transition-colors"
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
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] rounded-2xl shadow-2xl w-full max-w-md p-6 border border-[var(--t-border)]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-[var(--t-text)]">แก้ไขสินค้า</h2>
              <button onClick={onCloseEdit} className="text-[var(--t-text-muted)] hover:text-[var(--t-text)] text-2xl leading-none">&times;</button>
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
                  <label className="block text-xs font-semibold text-[var(--t-text)] mb-1">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-lg px-3 py-2 text-sm text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/40"
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-gradient-to-r from-[var(--t-primary)] to-[var(--t-accent)] text-white text-sm font-semibold py-2 rounded-lg disabled:opacity-50">
                  {submitting ? "กำลังบันทึก..." : "บันทึก"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border border-[var(--t-border)] text-[var(--t-text-muted)] hover:bg-[var(--t-badge-bg)] text-sm font-medium py-2 rounded-lg transition-colors">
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
