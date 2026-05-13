export type Product = {
  _id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  createdAt: string;
};

export type FormData = {
  name: string;
  price: string;
  description: string;
  category: string;
  stock: string;
};

export interface LayoutProps {
  products: Product[];
  loading: boolean;
  success: string;
  form: FormData;
  onFormChange: (f: FormData) => void;
  onAdd: (e: React.FormEvent) => void;
  submitting: boolean;
  editTarget: Product | null;
  editForm: FormData;
  onEditFormChange: (f: FormData) => void;
  onEditSubmit: (e: React.FormEvent) => void;
  onOpenEdit: (p: Product) => void;
  onCloseEdit: () => void;
}
