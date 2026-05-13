"use client";
import { useState } from "react";
import type { LayoutProps, Product } from "./types";

export default function KanbanLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  const [showForm, setShowForm] = useState(false);

  const grouped = products.reduce<Record<string, Product[]>>((acc, p) => {
    const key = p.category || "ไม่มีหมวดหมู่";
    if (!acc[key]) acc[key] = [];
    acc[key].push(p);
    return acc;
  }, {});

  const columns = Object.entries(grouped);

  const colColors = [
    "border-t-violet-500",
    "border-t-cyan-500",
    "border-t-fuchsia-500",
    "border-t-emerald-500",
    "border-t-amber-500",
    "border-t-rose-500",
  ];

  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-sans">
      {/* Header */}
      <header className="bg-[var(--t-bg-card)] border-b border-[var(--t-border)] px-6 py-4">
        <div className="max-w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--t-primary)] to-[var(--t-accent)] flex items-center justify-center">
              <span className="text-xs font-black text-white">KB</span>
            </div>
            <div>
              <h1 className="text-sm font-extrabold text-[var(--t-text)] leading-none">Product Board</h1>
              <p className="text-xs text-[var(--t-text-muted)] mt-0.5">{products.length} items · {columns.length} columns</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {success && (
              <span className="text-xs font-semibold text-[var(--t-accent)] border border-[var(--t-accent)]/30 bg-[var(--t-accent)]/10 px-3 py-1 rounded-full">
                {success}
              </span>
            )}
            <button
              onClick={() => setShowForm(!showForm)}
              className="text-xs font-bold bg-[var(--t-primary)] hover:bg-[var(--t-primary-hover)] text-white px-4 py-2 rounded-lg transition-colors"
            >
              {showForm ? "✕" : "+ สินค้าใหม่"}
            </button>
          </div>
        </div>
      </header>

      {/* Add Form — dropdown */}
      {showForm && (
        <div className="bg-[var(--t-bg-form)] border-b border-[var(--t-border)] px-6 py-5">
          <form onSubmit={(e) => { onAdd(e); setShowForm(false); }}
            className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-3 items-end">
            {[
              { label: "ชื่อสินค้า *", key: "name" as const, type: "text", placeholder: "ชื่อสินค้า" },
              { label: "ราคา *", key: "price" as const, type: "number", placeholder: "0" },
              { label: "หมวดหมู่", key: "category" as const, type: "text", placeholder: "Category" },
              { label: "สต็อก", key: "stock" as const, type: "number", placeholder: "0" },
              { label: "รายละเอียด", key: "description" as const, type: "text", placeholder: "Details" },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-bold text-[var(--t-text-muted)] mb-1">{label}</label>
                <input
                  type={type}
                  required={label.endsWith("*")}
                  min={type === "number" ? "0" : undefined}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                  className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-lg px-3 py-1.5 text-xs text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/40"
                />
              </div>
            ))}
            <button type="submit" disabled={submitting}
              className="bg-[var(--t-primary)] text-white text-xs font-bold py-1.5 rounded-lg disabled:opacity-50 hover:bg-[var(--t-primary-hover)] transition-colors">
              {submitting ? "..." : "+ เพิ่ม"}
            </button>
          </form>
        </div>
      )}

      {/* Kanban board */}
      <div className="overflow-x-auto px-6 py-6">
        {loading ? (
          <div className="flex gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="w-64 shrink-0 bg-[var(--t-bg-card)] rounded-xl border border-[var(--t-border)] p-4 space-y-3 animate-pulse">
                <div className="h-3 bg-[var(--t-border)] rounded w-1/2" />
                <div className="h-16 bg-[var(--t-border)] rounded-lg" />
                <div className="h-16 bg-[var(--t-border)] rounded-lg" />
              </div>
            ))}
          </div>
        ) : columns.length === 0 ? (
          <div className="text-center py-24 text-[var(--t-text-muted)]">
            <p className="text-4xl mb-3">📋</p>
            <p className="font-semibold">ยังไม่มีสินค้า</p>
          </div>
        ) : (
          <div className="flex gap-4 pb-4" style={{ minWidth: `${columns.length * 280}px` }}>
            {columns.map(([cat, items], colIdx) => (
              <div key={cat} className={`w-64 shrink-0 bg-[var(--t-bg-card)] rounded-xl border border-[var(--t-border)] overflow-hidden border-t-4 ${colColors[colIdx % colColors.length]}`}>
                <div className="px-4 py-3 border-b border-[var(--t-border)] flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[var(--t-text)] uppercase tracking-wider">{cat}</span>
                  <span className="text-xs font-bold text-[var(--t-text-muted)] bg-[var(--t-bg)] px-2 py-0.5 rounded-full">{items.length}</span>
                </div>
                <div className="p-3 space-y-2">
                  {items.map((p) => (
                    <div
                      key={p._id}
                      onClick={() => onOpenEdit(p)}
                      className="bg-[var(--t-bg)] rounded-lg border border-[var(--t-border)] p-3 cursor-pointer hover:border-[var(--t-primary)]/50 hover:shadow-md transition-all group"
                    >
                      <p className="text-xs font-bold text-[var(--t-text)] mb-2 leading-tight">{p.name}</p>
                      {p.description && (
                        <p className="text-[0.65rem] text-[var(--t-text-muted)] mb-2 line-clamp-2">{p.description}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[var(--t-price-color)]">
                          ฿{p.price.toLocaleString()}
                        </span>
                        <span className={`text-[0.6rem] font-bold px-1.5 py-0.5 rounded-full ${
                          p.stock > 0 ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
                        }`}>
                          {p.stock > 0 ? p.stock : "หมด"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] rounded-2xl shadow-2xl w-full max-w-md p-6 border border-[var(--t-border)]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs text-[var(--t-text-muted)] mb-0.5">แก้ไขการ์ด</p>
                <h2 className="text-sm font-extrabold text-[var(--t-text)]">{editTarget.name}</h2>
              </div>
              <button onClick={onCloseEdit} className="text-[var(--t-text-muted)] text-xl">&times;</button>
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
                  <label className="block text-xs font-bold text-[var(--t-text-muted)] mb-1">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="w-full bg-[var(--t-bg)] border border-[var(--t-border)] rounded-lg px-3 py-1.5 text-xs text-[var(--t-text)] focus:outline-none focus:ring-2 focus:ring-[var(--t-primary)]/40"
                  />
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-[var(--t-primary)] text-white text-xs font-bold py-2 rounded-lg disabled:opacity-50">
                  {submitting ? "..." : "บันทึก"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border border-[var(--t-border)] text-[var(--t-text-muted)] text-xs font-medium py-2 rounded-lg hover:bg-[var(--t-bg)] transition-colors">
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
