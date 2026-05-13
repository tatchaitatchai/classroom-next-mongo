"use client";
import type { LayoutProps } from "./types";

export default function NordicLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-sans">
      {/* Header — clean and minimal */}
      <header className="bg-[var(--t-bg-card)] border-b border-[var(--t-border)]">
        <div className="max-w-5xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-1 h-8 bg-[var(--t-accent)] rounded-full" />
            <div>
              <h1 className="text-lg font-extrabold text-[var(--t-text)] tracking-tight">Products</h1>
              <p className="text-xs text-[var(--t-text-muted)]">{products.length} items in database</p>
            </div>
          </div>
          {success && (
            <span className="text-xs font-medium text-[var(--t-accent)] bg-blue-50 border border-blue-100 px-3 py-1 rounded-md">
              {success}
            </span>
          )}
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-8 py-8 space-y-8">
        {/* Add Form — clean card */}
        <section className="bg-[var(--t-bg-card)] rounded-xl border border-[var(--t-border)] p-6">
          <h2 className="text-sm font-bold text-[var(--t-text)] mb-5">New Product</h2>
          <form onSubmit={onAdd} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: "Name *", key: "name" as const, type: "text", placeholder: "Product name" },
              { label: "Price *", key: "price" as const, type: "number", placeholder: "0" },
              { label: "Category", key: "category" as const, type: "text", placeholder: "Category" },
              { label: "Stock", key: "stock" as const, type: "number", placeholder: "0" },
              { label: "Description", key: "description" as const, type: "text", placeholder: "Description" },
            ].map(({ label, key, type, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-[var(--t-text-muted)] mb-1.5">{label}</label>
                <input
                  type={type}
                  required={label.endsWith("*")}
                  min={type === "number" ? "0" : undefined}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                  className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-lg px-3 py-2 text-sm text-[var(--t-text)] focus:outline-none focus:border-[var(--t-accent)] focus:ring-1 focus:ring-[var(--t-accent)] transition-colors"
                />
              </div>
            ))}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[var(--t-primary)] hover:bg-[var(--t-primary-hover)] disabled:opacity-40 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
              >
                {submitting ? "Adding..." : "Add Product"}
              </button>
            </div>
          </form>
        </section>

        {/* Product Grid — clean symmetric */}
        <section>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-[var(--t-bg-card)] rounded-xl border border-[var(--t-border)] p-5 animate-pulse space-y-3">
                  <div className="h-3 bg-[var(--t-border)] rounded w-2/3" />
                  <div className="h-2 bg-[var(--t-border)] rounded w-full" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-[var(--t-text-muted)] bg-[var(--t-bg-card)] rounded-xl border border-[var(--t-border)]">
              <p className="text-3xl mb-2">○</p>
              <p className="text-sm font-medium">No products yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((p) => (
                <div
                  key={p._id}
                  className="group bg-[var(--t-bg-card)] rounded-xl border border-[var(--t-border)] hover:border-[var(--t-accent)]/40 hover:shadow-md transition-all duration-200 p-5 flex flex-col gap-3"
                >
                  {p.category && (
                    <span className="self-start text-xs font-semibold text-[var(--t-text-muted)] bg-[var(--t-bg-form)] border border-[var(--t-border)] px-2 py-0.5 rounded-md">
                      {p.category}
                    </span>
                  )}
                  <h3 className="font-bold text-[var(--t-text)] text-sm leading-tight">{p.name}</h3>
                  {p.description && (
                    <p className="text-xs text-[var(--t-text-muted)] leading-relaxed line-clamp-2">{p.description}</p>
                  )}
                  <div className="mt-auto pt-3 border-t border-[var(--t-border)] flex items-center justify-between">
                    <span className="text-base font-extrabold text-[var(--t-price-color)]">฿{p.price.toLocaleString()}</span>
                    <span className={`text-xs font-medium ${p.stock > 0 ? "text-emerald-600" : "text-red-400"}`}>
                      {p.stock > 0 ? p.stock : "—"}
                    </span>
                  </div>
                  <button
                    onClick={() => onOpenEdit(p)}
                    className="w-full text-xs text-[var(--t-text-muted)] hover:text-[var(--t-text)] hover:bg-[var(--t-bg-form)] border border-[var(--t-border)] rounded-lg py-1.5 transition-colors"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] rounded-2xl shadow-xl w-full max-w-md p-6 border border-[var(--t-border)]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-[var(--t-text)]">Edit Product</h2>
              <button onClick={onCloseEdit} className="text-[var(--t-text-muted)] hover:text-[var(--t-text)] text-xl">&times;</button>
            </div>
            <form onSubmit={onEditSubmit} className="space-y-4">
              {[
                { label: "Name *", key: "name" as const, type: "text" },
                { label: "Price *", key: "price" as const, type: "number" },
                { label: "Category", key: "category" as const, type: "text" },
                { label: "Stock", key: "stock" as const, type: "number" },
                { label: "Description", key: "description" as const, type: "text" },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-[var(--t-text-muted)] mb-1">{label}</label>
                  <input
                    type={type}
                    required={label.endsWith("*")}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="w-full bg-[var(--t-input-bg)] border border-[var(--t-border)] rounded-lg px-3 py-2 text-sm text-[var(--t-text)] focus:outline-none focus:border-[var(--t-accent)] transition-colors"
                  />
                </div>
              ))}
              <div className="flex gap-3 pt-1">
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-[var(--t-primary)] hover:bg-[var(--t-primary-hover)] text-white text-sm font-semibold py-2 rounded-lg disabled:opacity-50">
                  {submitting ? "Saving..." : "Save"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 border border-[var(--t-border)] text-[var(--t-text-muted)] text-sm font-medium py-2 rounded-lg hover:bg-[var(--t-bg-form)] transition-colors">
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
