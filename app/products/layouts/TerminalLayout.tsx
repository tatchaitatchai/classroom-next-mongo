"use client";
import { useState } from "react";
import type { LayoutProps } from "./types";

export default function TerminalLayout({
  products, loading, success, form, onFormChange, onAdd, submitting,
  editTarget, editForm, onEditFormChange, onEditSubmit, onOpenEdit, onCloseEdit,
}: LayoutProps) {
  const [showForm, setShowForm] = useState(false);
  const now = new Date().toLocaleString("th-TH");

  return (
    <div className="min-h-screen bg-[var(--t-bg)] font-mono text-[var(--t-text)]">
      {/* Terminal title bar */}
      <div className="bg-zinc-800 border-b border-zinc-700 px-4 py-2 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-3 text-xs text-zinc-400">product-manager — zsh — 140×40</span>
      </div>

      {/* Terminal content */}
      <div className="p-6 max-w-5xl mx-auto space-y-4">
        {/* Welcome */}
        <div className="text-[var(--t-text)] space-y-1">
          <p className="text-[var(--t-accent)]">Last login: {now}</p>
          <p className="text-[var(--t-text-muted)]">MongoDB Product Manager v1.0.0</p>
          <p className="text-[var(--t-text-muted)]">Type <span className="text-[var(--t-text)]">help</span> for commands</p>
        </div>

        <div className="border-t border-[var(--t-border)] pt-4" />

        {/* Add command */}
        <div>
          <p className="text-[var(--t-text-muted)] mb-2">
            <span className="text-[var(--t-accent)]">user@mongodb</span>
            <span className="text-[var(--t-text-muted)]">:</span>
            <span className="text-blue-400">~</span>
            <span className="text-white">$ </span>
            <button
              onClick={() => setShowForm(!showForm)}
              className="text-[var(--t-text)] hover:text-[var(--t-accent)] transition-colors"
            >
              {showForm ? "clear" : "add-product"}
            </button>
          </p>

          {showForm && (
            <div className="bg-[var(--t-bg-card)] border border-[var(--t-border)] rounded-lg p-4 ml-4 space-y-2">
              <p className="text-[var(--t-text-muted)] text-xs mb-3">&gt; product.create({"{"})</p>
              <form onSubmit={(e) => { onAdd(e); setShowForm(false); }} className="space-y-2">
                {[
                  { label: "name", key: "name" as const, type: "text", placeholder: '"iPhone 15"', required: true },
                  { label: "price", key: "price" as const, type: "number", placeholder: "29900", required: true },
                  { label: "category", key: "category" as const, type: "text", placeholder: '"Electronics"', required: false },
                  { label: "stock", key: "stock" as const, type: "number", placeholder: "50", required: false },
                  { label: "description", key: "description" as const, type: "text", placeholder: '"Product details..."', required: false },
                ].map(({ label, key, type, placeholder, required }) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className="text-[var(--t-text-muted)] text-xs w-24 shrink-0">  {label}:</span>
                    <input
                      type={type}
                      required={required}
                      min={type === "number" ? "0" : undefined}
                      placeholder={placeholder}
                      value={form[key]}
                      onChange={(e) => onFormChange({ ...form, [key]: e.target.value })}
                      className="flex-1 bg-transparent border-b border-[var(--t-border)] focus:border-[var(--t-text)] px-1 py-0.5 text-xs text-[var(--t-text)] outline-none placeholder-[var(--t-text-muted)]/40"
                    />
                  </div>
                ))}
                <p className="text-[var(--t-text-muted)] text-xs">{"}"}</p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 text-xs font-bold text-[var(--t-bg)] bg-[var(--t-text)] hover:bg-[var(--t-accent)] disabled:opacity-50 px-4 py-1.5 rounded transition-colors"
                >
                  {submitting ? "Inserting..." : "db.products.insertOne()"}
                </button>
              </form>
            </div>
          )}
        </div>

        {success && (
          <p className="text-[var(--t-accent)] text-xs">
            <span className="text-[var(--t-text-muted)]">[SUCCESS]</span> {success}
          </p>
        )}

        {/* List command */}
        <div>
          <p className="text-[var(--t-text-muted)] mb-2">
            <span className="text-[var(--t-accent)]">user@mongodb</span>
            <span className="text-[var(--t-text-muted)]">:</span>
            <span className="text-blue-400">~</span>
            <span className="text-white">$ </span>
            <span className="text-[var(--t-text)]">db.products.find({"{}"})</span>
          </p>

          {loading ? (
            <div className="ml-4 text-[var(--t-text-muted)] text-xs animate-pulse space-y-1">
              <p>Fetching documents...</p>
              <p className="opacity-60">▍</p>
            </div>
          ) : products.length === 0 ? (
            <p className="ml-4 text-[var(--t-text-muted)] text-xs">No documents found. Collection is empty.</p>
          ) : (
            <div className="ml-4 space-y-2">
              {/* Table header */}
              <div className="text-xs text-[var(--t-text-muted)] grid grid-cols-12 gap-2 border-b border-[var(--t-border)] pb-1">
                <span className="col-span-3">name</span>
                <span className="col-span-2">category</span>
                <span className="col-span-2 text-right">price</span>
                <span className="col-span-1 text-center">stock</span>
                <span className="col-span-4">description</span>
              </div>
              {products.map((p) => (
                <div
                  key={p._id}
                  onClick={() => onOpenEdit(p)}
                  className="text-xs grid grid-cols-12 gap-2 hover:bg-[var(--t-bg-card)] px-1 py-0.5 rounded cursor-pointer group transition-colors"
                >
                  <span className="col-span-3 text-[var(--t-text)] font-bold truncate">{p.name}</span>
                  <span className="col-span-2 text-[var(--t-accent)] truncate">{p.category || "—"}</span>
                  <span className="col-span-2 text-right text-[var(--t-price-color)] font-bold">฿{p.price.toLocaleString()}</span>
                  <span className={`col-span-1 text-center font-bold ${p.stock > 0 ? "text-[var(--t-text)]" : "text-red-500"}`}>
                    {p.stock}
                  </span>
                  <span className="col-span-3 text-[var(--t-text-muted)] truncate">{p.description || "—"}</span>
                  <span className="col-span-1 text-[var(--t-text-muted)] opacity-0 group-hover:opacity-100 text-right">[edit]</span>
                </div>
              ))}
              <p className="text-[var(--t-text-muted)] text-xs pt-1">
                {"{"}returned: {products.length} document{products.length !== 1 ? "s" : ""}{"}"}
              </p>
            </div>
          )}
        </div>

        {/* Cursor */}
        <div className="flex items-center gap-1">
          <span className="text-[var(--t-accent)]">user@mongodb</span>
          <span className="text-[var(--t-text-muted)]">:</span>
          <span className="text-blue-400">~</span>
          <span className="text-white">$ </span>
          <span className="w-2 h-4 bg-[var(--t-text)] animate-pulse inline-block" />
        </div>
      </div>

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--t-bg-card)] border border-[var(--t-border)] rounded-lg w-full max-w-md p-6">
            <p className="text-[var(--t-text-muted)] text-xs mb-1">&gt; db.products.updateOne({"{"}</p>
            <p className="text-[var(--t-accent)] text-xs mb-4">  _id: &quot;{editTarget._id.slice(-8)}&quot;</p>
            <form onSubmit={onEditSubmit} className="space-y-2">
              {[
                { label: "name", key: "name" as const, type: "text", required: true },
                { label: "price", key: "price" as const, type: "number", required: true },
                { label: "category", key: "category" as const, type: "text", required: false },
                { label: "stock", key: "stock" as const, type: "number", required: false },
                { label: "description", key: "description" as const, type: "text", required: false },
              ].map(({ label, key, type, required }) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="text-[var(--t-text-muted)] text-xs w-24 shrink-0">  {label}:</span>
                  <input
                    type={type}
                    required={required}
                    min={type === "number" ? "0" : undefined}
                    value={editForm[key]}
                    onChange={(e) => onEditFormChange({ ...editForm, [key]: e.target.value })}
                    className="flex-1 bg-transparent border-b border-[var(--t-border)] focus:border-[var(--t-text)] px-1 py-0.5 text-xs text-[var(--t-text)] outline-none"
                  />
                </div>
              ))}
              <p className="text-[var(--t-text-muted)] text-xs">{"}"}</p>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={submitting}
                  className="flex-1 text-xs font-bold text-[var(--t-bg)] bg-[var(--t-text)] hover:bg-[var(--t-accent)] py-1.5 rounded disabled:opacity-50 transition-colors">
                  {submitting ? "Updating..." : "db.updateOne()"}
                </button>
                <button type="button" onClick={onCloseEdit}
                  className="flex-1 text-xs border border-[var(--t-border)] text-[var(--t-text-muted)] hover:text-[var(--t-text)] py-1.5 rounded transition-colors">
                  Ctrl+C (cancel)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
