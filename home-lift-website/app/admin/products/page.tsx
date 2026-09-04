"use client";

import { ChangeEvent, useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  image: string;
};

const defaultProducts: Product[] = [
  {
    id: 1,
    name: "Home Lift",
    description:
      "Compact residential lift solution designed for comfortable everyday mobility.",
    status: "Active",
    image: "/images/home3.jpeg",
  },
  {
    id: 2,
    name: "Villa Lift",
    description:
      "Premium lift solution designed to complement modern villa architecture.",
    status: "Active",
    image: "/images/villa2.jpeg",
  },
  {
    id: 3,
    name: "Residential Lift",
    description:
      "Practical vertical mobility solution for residential buildings and low-rise spaces.",
    status: "Active",
    image: "/images/residential.jpeg",
  },
];

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    status: "Active" as "Active" | "Inactive",
    image: "",
  });

  // Load products
  useEffect(() => {
    const savedProducts = localStorage.getItem("kvm-products");

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(defaultProducts);
      localStorage.setItem(
        "kvm-products",
        JSON.stringify(defaultProducts)
      );
    }
  }, []);

  // Save products
  const saveProducts = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);

    localStorage.setItem(
      "kvm-products",
      JSON.stringify(updatedProducts)
    );
  };

  // Image upload
  const handleImageUpload = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // Limit image size
    if (file.size > 5 * 1024 * 1024) {
      alert("Please choose an image smaller than 5MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((previous) => ({
        ...previous,
        image: reader.result as string,
      }));
    };

    reader.readAsDataURL(file);
  };

  // Open add form
  const handleAdd = () => {
    setEditingId(null);

    setForm({
      name: "",
      description: "",
      status: "Active",
      image: "",
    });

    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (product: Product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      description: product.description,
      status: product.status,
      image: product.image,
    });

    setShowForm(true);
  };

  // Save product
  const handleSave = () => {
    if (!form.name.trim()) {
      alert("Please enter product name.");
      return;
    }

    if (!form.description.trim()) {
      alert("Please enter product description.");
      return;
    }

    if (editingId !== null) {
      // EDIT
      const updatedProducts = products.map((product) =>
        product.id === editingId
          ? {
              ...product,
              name: form.name,
              description: form.description,
              status: form.status,
              image: form.image || product.image,
            }
          : product
      );

      saveProducts(updatedProducts);
    } else {
      // ADD
      const newProduct: Product = {
        id: Date.now(),
        name: form.name,
        description: form.description,
        status: form.status,
        image: form.image,
      };

      saveProducts([...products, newProduct]);
    }

    setShowForm(false);
    setEditingId(null);
  };

  // Delete
  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    const updatedProducts = products.filter(
      (product) => product.id !== id
    );

    saveProducts(updatedProducts);
  };

  return (
    <div className="min-h-screen">

      {/* Header */}
      <header className="border-b bg-white px-6 py-5 md:px-10">
        <p className="text-sm text-slate-500">
          Website Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-950">
          Products
        </h1>
      </header>

      <div className="p-6 md:p-10">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-xl font-bold text-slate-950">
              Lift Products
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage products displayed on the website.
            </p>
          </div>

          <button
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
          >
            <Plus size={18} />
            Add Product
          </button>

        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="mt-8 rounded-3xl border bg-white p-6 shadow-sm md:p-8">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm font-medium text-amber-600">
                  {editingId !== null
                    ? "Edit Product"
                    : "New Product"}
                </p>

                <h2 className="mt-1 text-xl font-bold text-slate-950">
                  {editingId !== null
                    ? "Update Product"
                    : "Add Product"}
                </h2>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Product Name
                </label>

                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  placeholder="Example: Premium Home Lift"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500"
                />
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Status
                </label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as
                        | "Active"
                        | "Inactive",
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
                >
                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>
                </select>
              </div>

              {/* Image */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-semibold">
                  Product Image
                </label>

                <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-amber-500">

                  {form.image ? (
                    <>
                      <img
                        src={form.image}
                        alt="Product preview"
                        className="h-52 w-full object-cover"
                      />

                      <div className="flex w-full items-center justify-center gap-2 py-3 text-sm font-medium text-slate-500">
                        <Upload size={16} />
                        Change Image
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
                        <Upload
                          size={24}
                          className="text-amber-600"
                        />
                      </div>

                      <p className="mt-4 font-semibold">
                        Upload Product Image
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        JPG, PNG, JPEG or WEBP • Max 5MB
                      </p>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                </label>

              </div>

              {/* Description */}
              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-semibold">
                  Description
                </label>

                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                  placeholder="Describe this lift product..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                />

              </div>

            </div>

            {/* Actions */}
            <div className="mt-7 flex justify-end gap-3">

              <button
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
              >
                {editingId !== null
                  ? "Update Product"
                  : "Save Product"}
              </button>

            </div>

          </div>
        )}

        {/* Product Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-2xl border bg-white transition hover:shadow-lg"
            >

              {/* Image */}
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div className="flex h-52 items-center justify-center bg-slate-100">
                  <ImageIcon
                    size={35}
                    className="text-slate-300"
                  />
                </div>
              )}

              <div className="p-6">

                <div className="flex items-start justify-between gap-3">

                  <h3 className="text-lg font-bold text-slate-950">
                    {product.name}
                  </h3>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      product.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {product.status}
                  </span>

                </div>

                <p className="mt-4 text-sm leading-6 text-slate-500">
                  {product.description}
                </p>

                <div className="mt-6 flex gap-2 border-t pt-5">

                  <button
                    onClick={() => handleEdit(product)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-100 py-2.5 text-sm font-semibold transition hover:bg-slate-200"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDelete(product.id)
                    }
                    className="rounded-lg bg-red-50 px-3 text-red-500 transition hover:bg-red-100"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}