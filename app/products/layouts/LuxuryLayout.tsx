"use client";
import type { LayoutProps } from "./types";

export default function LuxuryLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-serif">
      {/* Luxury top banner */}
      <div className="bg-[var(--t-primary)] text-white text-center py-2 text-xs font-bold tracking-[0.3em] uppercase">
        Exclusive Collection · MongoDB Boutique
      </div>

      {/* Header */}
      <header className="border-b border-[var(--t-border)] py-8 text-center bg-[var(--t-bg-card)]">
        <p className="text-xs tracking-[0.4em] text-[var(--t-text-muted)] uppercase mb-2">Premium</p>
        <h1 className="text-4xl font-black tracking-tight text-[var(--t-text)]" style={{ fontFamily: "Georgia, serif" }}>
          BOUTIQUE
        </h1>
        <div className="flex items-center justify-center gap-3 mt-2">
          <div className="h-px w-12 bg-[var(--t-accent)]" />
          <span className="text-xs text-[var(--t-accent)] font-bold tracking-widest uppercase">Est. 2024</span>
          <div className="h-px w-12 bg-[var(--t-accent)]" />
        </div>
        {success && (
          <p className="mt-3 text-xs text-[var(--t-primary)] font-semibold tracking-wider">{success}</p>
        )}
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-12">
        {/* Add Form — elegant centered */}
        <section className="bg-[var(--t-bg-card)] border border-[var(--t-border)] p-8">
          <h2 className="text-center text-xs tracking-[0.4em] uppercase text-[var(--t-text-muted)] mb-6">Add New Item</h2>
          <form onSubmit={onAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { label: "Product Name *", key: "name" as const, type: "text", placeholder: "e.g. Silk Blouse" },
              { label: "Price (THB) *", key: "price" as const, type: "number", placeholder: "0" },
              { label: "Category", key: "category" as const, type: "text", placeholder: "e.g. Accessories" },
              { label: "Stock Qty", key: "stock" as const, type: "number", placeholder: "0" },
              { label: "Description", key: "description" as const, type: "text", placeholder: "Product details..." },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key} className={key === "description" || key === "name" ? "sm:col-span-2" : ""}>
                <label className="block text-xs font-bold tracking-[0.2em] uppercase text-[var(--t-text-muted)] mb-2">{label}</label>
                <input
                  type={type}
                  required={label.endsWith("*")}
                  min={type === "number" ? "0" : undefined}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                  className="w-full bg-transparent border border-[var(--t-border)] px-4 py-3 text-sm text-[var(--t-text)] focus:outline-none focus:border-[var(--t-primary)] transition-colors"
                />
              </div>
            ))}
            <div className="sm:col-span-2 text-center">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[var(--t-primary)] hover:bg-[var(--t-primary-hover)] disabled:opacity-50 text-white text-xs font-extrabold tracking-[0.3em] uppercase px-10 py-3 transition-colors"
              >
                {submitting ? "Processing..." : "Add to Collection"}
              </button>
            </div>
          </form>
        </section>

        {/* Products — editorial list */}
        <section>
          <h2 className="text-center text-xs tracking-[0.4em] uppercase text-[var(--t-text-muted)] mb-6">Our Collection</h2>
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="border border-[var(--t-border)] p-6 animate-pulse flex gap-6">
                  <div className="w-16 h-16 bg-[var(--t-border)] shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-[var(--t-border)] rounded w-1/3" />
                    <div className="h-3 bg-[var(--t-border)] rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-[var(--t-text-muted)] border border-[var(--t-border)]">
              <p className="text-xs tracking-[0.3em] uppercase">Collection is Empty</p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--t-border)] border border-[var(--t-border)]">
              {products.map((p) => (
                <div
                  key={p._id}
                  className="group p-6 flex items-center justify-between gap-6 hover:bg-[var(--t-bg-form)] transition-colors cursor-pointer"
                  onClick={() => onOpenEdit(p)}
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-[var(--t-badge-bg)] border border-[var(--t-border)] flex items-center justify-center text-lg shrink-0">
                      🛍
                    </div>
                    <div>
                      <h3 className="font-bold text-[var(--t-text)] tracking-wide">{p.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        {p.category && (
                          <span className="text-xs tracking-[0.15em] uppercase text-[var(--t-text-muted)] font-medium">
                            {p.category}
                          </span>
                        )}
                        {p.description && (
                          <span className="text-xs text-[var(--t-text-muted)] line-clamp-1">{p.description}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xl font-black text-[var(--t-price-color)]">฿{p.price.toLocaleString()}</p>
                    <p className={`text-xs mt-0.5 font-semibold tracking-wider uppercase ${
                      p.stock > 0 ? "text-emerald-600" : "text-red-400"
                    }`}>
                      {p.stock > 0 ? `Qty ${p.stock}` : "Sold Out"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="text-center text-xs text-[var(--t-text-muted)] tracking-[0.2em] uppercase border-t border-[var(--t-border)] pt-8">
          Boutique Theme · MongoDB + Next.js
        </footer>
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] w-full max-w-md p-8 border border-[var(--t-border)]">
            <h2 className="text-center text-xs tracking-[0.4em] uppercase text-[var(--t-text-muted)] mb-6">Edit Item</h2>
            <form onSubmit={onEditSubmit} className="space-y-4">
              {[
                { label: "Product Name *", key: "name" as const, type: "text" },
                { label: "Price *", key: "price" as const, type: "number" },
                { label: "Category", key: "category" as const, type: "text" },
                { label: "Stock", key: "stock" as const, type: "number" },
                { label: "Description", key: "description" as const, type: "text" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-xs font-bold tracking-[0.2em] uppercase text-[var(--t-text-muted)] mb-2">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="w-full bg-transparent border border-[var(--t-border)] px-4 py-2.5 text-sm text-[var(--t-text)] focus:outline-none focus:border-[var(--t-primary)] transition-colors"
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-[var(--t-primary)] text-white text-xs font-extrabold tracking-widest uppercase py-3 disabled:opacity-50">
                  {submitting ? "..." : "Save"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border border-[var(--t-border)] text-[var(--t-text-muted)] text-xs font-extrabold tracking-widest uppercase py-3 hover:bg-[var(--t-bg-form)] transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
