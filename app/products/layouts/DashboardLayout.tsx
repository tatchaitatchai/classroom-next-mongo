"use client";
import type { LayoutProps } from "./types";

export default function DashboardLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  const totalValue = products.reduce((s, p) => s + p.price * (p.stock || 0), 0);
  const inStock = products.filter((p) => p.stock > 0).length;
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))].length;

  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-sans">
      {/* Top nav */}
      <header className="bg-[var(--t-bg-card)] border-b border-[var(--t-border)] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--t-primary)] to-[var(--t-accent)] flex items-center justify-center text-white font-black text-sm">P</div>
          <span className="font-extrabold text-[var(--t-text)]">Product Dashboard</span>
        </div>
        <div className="flex items-center gap-3">
          {success && (
            <span className="text-xs font-semibold text-[var(--t-primary)] bg-[var(--t-badge-bg)] px-3 py-1 rounded-full border border-[var(--t-border)]">
              {success}
            </span>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "สินค้าทั้งหมด", value: products.length, icon: "📦", color: "text-[var(--t-primary)]" },
            { label: "มีสต็อก", value: inStock, icon: "✅", color: "text-emerald-500" },
            { label: "หมวดหมู่", value: categories, icon: "🏷", color: "text-[var(--t-accent)]" },
            { label: "มูลค่ารวม", value: `฿${totalValue.toLocaleString()}`, icon: "💰", color: "text-amber-500" },
          ].map((s) => (
            <div key={s.label} className="bg-[var(--t-bg-card)] rounded-2xl border border-[var(--t-border)] shadow-sm p-4 flex items-center gap-3">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <div className={`text-xl font-black ${s.color}`}>{s.value}</div>
                <div className="text-xs text-[var(--t-text-muted)] font-medium">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Form */}
        <div className="bg-[var(--t-bg-card)] rounded-2xl border border-[var(--t-border)] shadow-sm p-5">
          <h2 className="text-sm font-extrabold text-[var(--t-text)] mb-4">เพิ่มสินค้าใหม่</h2>
          <form onSubmit={onAdd} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-end">
            {[
              { label: "ชื่อสินค้า *", key: "name" as const, type: "text", placeholder: "ชื่อสินค้า" },
              { label: "ราคา *", key: "price" as const, type: "number", placeholder: "0" },
              { label: "หมวดหมู่", key: "category" as const, type: "text", placeholder: "Category" },
              { label: "สต็อก", key: "stock" as const, type: "number", placeholder: "0" },
              { label: "รายละเอียด", key: "description" as const, type: "text", placeholder: "รายละเอียด" },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-[var(--t-text-muted)] mb-1">{label}</label>
                <input
                  type={type}
                  required={label.endsWith("*")}
                  min={type === "number" ? "0" : undefined}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                  className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-lg px-3 py-2 text-xs text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={submitting}
              className="bg-gradient-to-r from-[var(--t-primary)] to-[var(--t-accent)] hover:opacity-90 disabled:opacity-50 text-white text-xs font-extrabold px-4 py-2 rounded-lg transition-opacity"
            >
              {submitting ? "..." : "+ เพิ่ม"}
            </button>
          </form>
        </div>

        {/* Product Table */}
        <div className="bg-[var(--t-bg-card)] rounded-2xl border border-[var(--t-border)] shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-[var(--t-border)] flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[var(--t-text)]">รายการสินค้า</h2>
          </div>
          {loading ? (
            <div className="divide-y divide-[var(--t-border)]">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="px-5 py-3 animate-pulse flex gap-4">
                  <div className="h-3 bg-[var(--t-border)] rounded w-1/4" />
                  <div className="h-3 bg-[var(--t-border)] rounded w-1/6" />
                  <div className="h-3 bg-[var(--t-border)] rounded w-1/5" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16 text-[var(--t-text-muted)]">
              <p className="text-3xl mb-2">📋</p>
              <p className="text-sm font-medium">ไม่มีข้อมูล</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[var(--t-bg-form)]">
                    <th className="px-5 py-2.5 text-left text-xs font-extrabold text-[var(--t-text-muted)] uppercase tracking-wider">ชื่อสินค้า</th>
                    <th className="px-5 py-2.5 text-left text-xs font-extrabold text-[var(--t-text-muted)] uppercase tracking-wider">หมวดหมู่</th>
                    <th className="px-5 py-2.5 text-right text-xs font-extrabold text-[var(--t-text-muted)] uppercase tracking-wider">ราคา</th>
                    <th className="px-5 py-2.5 text-center text-xs font-extrabold text-[var(--t-text-muted)] uppercase tracking-wider">สต็อก</th>
                    <th className="px-5 py-2.5 text-center text-xs font-extrabold text-[var(--t-text-muted)] uppercase tracking-wider">สถานะ</th>
                    <th className="px-5 py-2.5 text-center text-xs font-extrabold text-[var(--t-text-muted)] uppercase tracking-wider">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--t-border)]">
                  {products.map((p) => (
                    <tr key={p._id} className="hover:bg-[var(--t-bg-form)] transition-colors">
                      <td className="px-5 py-3 font-semibold text-[var(--t-text)]">{p.name}</td>
                      <td className="px-5 py-3">
                        {p.category ? (
                          <span className="text-xs bg-[var(--t-badge-bg)] text-[var(--t-badge-text)] font-semibold px-2 py-0.5 rounded-full">
                            {p.category}
                          </span>
                        ) : (
                          <span className="text-[var(--t-text-muted)] text-xs">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right font-extrabold text-[var(--t-price-color)]">
                        ฿{p.price.toLocaleString()}
                      </td>
                      <td className="px-5 py-3 text-center text-[var(--t-text-muted)] font-medium">{p.stock}</td>
                      <td className="px-5 py-3 text-center">
                        <span className={`inline-block w-2 h-2 rounded-full ${p.stock > 0 ? "bg-emerald-400" : "bg-red-400"}`} />
                      </td>
                      <td className="px-5 py-3 text-center">
                        <button
                          onClick={() => onOpenEdit(p)}
                          className="text-xs font-semibold text-[var(--t-primary)] hover:text-[var(--t-primary-hover)] underline underline-offset-2"
                        >
                          แก้ไข
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] rounded-2xl shadow-2xl w-full max-w-md p-6 border border-[var(--t-border)]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-extrabold text-[var(--t-text)]">แก้ไข: {editTarget.name}</h2>
              <button onClick={onCloseEdit} className="text-[var(--t-text-muted)] text-2xl">&times;</button>
            </div>
            <form onSubmit={onEditSubmit} className="space-y-4">
              {[
                { label: "ชื่อสินค้า *", key: "name" as const, type: "text" },
                { label: "ราคา *", key: "price" as const, type: "number" },
                { label: "หมวดหมู่", key: "category" as const, type: "text" },
                { label: "สต็อก", key: "stock" as const, type: "number" },
                { label: "รายละเอียด", key: "description" as const, type: "text" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-[var(--t-text-muted)] mb-1">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-lg px-3 py-2 text-sm text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/30"
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-gradient-to-r from-[var(--t-primary)] to-[var(--t-accent)] text-white font-bold text-sm py-2 rounded-lg disabled:opacity-50">
                  {submitting ? "กำลังบันทึก..." : "บันทึก"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border border-[var(--t-border)] text-[var(--t-text-muted)] font-medium text-sm py-2 rounded-lg hover:bg-[var(--t-bg-form)] transition-colors">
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
