"use client";

import { useEffect, useState } from "react";
import { CURRENT_THEME } from "@/lib/theme-config";
import { themes } from "@/lib/themes";
import type { LayoutProps, Product, FormData } from "./layouts/types";

import SidebarLayout from "./layouts/SidebarLayout";
import MagazineLayout from "./layouts/MagazineLayout";
import MasonryLayout from "./layouts/MasonryLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import KanbanLayout from "./layouts/KanbanLayout";
import LuxuryLayout from "./layouts/LuxuryLayout";
import NordicLayout from "./layouts/NordicLayout";
import TerminalLayout from "./layouts/TerminalLayout";
import MinimalLayout from "./layouts/MinimalLayout";
import HeroLayout from "./layouts/HeroLayout";

const emptyForm: FormData = {
  name: "",
  price: "",
  description: "",
  category: "",
  stock: "",
};

function toFormData(p: Product): FormData {
  return {
    name: p.name,
    price: String(p.price),
    description: p.description ?? "",
    category: p.category ?? "",
    stock: String(p.stock ?? 0),
  };
}

const layoutMap: Record<string, React.ComponentType<LayoutProps>> = {
  sidebar: SidebarLayout,
  magazine: MagazineLayout,
  masonry: MasonryLayout,
  dashboard: DashboardLayout,
  kanban: KanbanLayout,
  luxury: LuxuryLayout,
  "nordic-grid": NordicLayout,
  terminal: TerminalLayout,
  minimal: MinimalLayout,
  hero: HeroLayout,
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [editForm, setEditForm] = useState<FormData>(emptyForm);

  async function fetchProducts() {
    setLoading(true);
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm(emptyForm);
    setSubmitting(false);
    setSuccess("เพิ่มสินค้าสำเร็จ!");
    fetchProducts();
    setTimeout(() => setSuccess(""), 3000);
  }

  function openEdit(p: Product) {
    setEditTarget(p);
    setEditForm(toFormData(p));
  }

  function closeEdit() {
    setEditTarget(null);
    setEditForm(emptyForm);
  }

  async function handleEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editTarget) return;
    setSubmitting(true);
    await fetch(`/api/products/${editTarget._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm),
    });
    setSubmitting(false);
    setSuccess("แก้ไขสินค้าสำเร็จ!");
    closeEdit();
    fetchProducts();
    setTimeout(() => setSuccess(""), 3000);
  }

  const theme = themes[CURRENT_THEME];
  const Layout = layoutMap[theme.layout];

  const props: LayoutProps = {
    products,
    loading,
    success,
    form,
    onFormChange: setForm,
    onAdd: handleAdd,
    submitting,
    editTarget,
    editForm,
    onEditFormChange: setEditForm,
    onEditSubmit: handleEdit,
    onOpenEdit: openEdit,
    onCloseEdit: closeEdit,
  };

  return <Layout {...props} />;
}
