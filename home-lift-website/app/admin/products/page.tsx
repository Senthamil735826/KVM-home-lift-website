"use client";

import {
  ChangeEvent,
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  RefreshCw,
  Loader2,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  image: string;
};

type ProductForm = {
  name: string;
  description: string;
  status: "Active" | "Inactive";
  image: string;
};

const emptyForm: ProductForm = {
  name: "",
  description: "",
  status: "Active",
  image: "",
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ProductForm>({ ...emptyForm });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  /* ========================= LOAD PRODUCTS ========================= */

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/products", {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message || "Failed to load products.");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid product data.");
      }

      setProducts(data);
    } catch (error) {
      console.error("Load products error:", error);

      setError(
        error instanceof Error ? error.message : "Failed to load products."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    const handleFocus = () => {
      loadProducts();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [loadProducts]);

  /* ========================= ADD PRODUCT ========================= */

  const handleAdd = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setShowForm(true);
    setError("");

    setTimeout(() => {
      document
        .getElementById("product-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  /* ========================= EDIT PRODUCT ========================= */

  const handleEdit = (product: Product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      description: product.description,
      status: product.status,
      image: product.image,
    });

    setShowForm(true);
    setError("");

    setTimeout(() => {
      document
        .getElementById("product-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  /* ========================= CLOSE FORM ========================= */

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ ...emptyForm });
    setError("");
  };

  /* ========================= IMAGE UPLOAD ========================= */

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Please choose an image smaller than 5MB.");
      e.target.value = "";
      return;
    }

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/jpg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please choose a JPG, PNG, JPEG or WEBP image.");
      e.target.value = "";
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

  /* ========================= SAVE PRODUCT ========================= */

  const handleSave = async () => {
    if (!form.name.trim()) {
      alert("Please enter product name.");
      return;
    }

    if (!form.description.trim()) {
      alert("Please enter product description.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const isEditing = editingId !== null;

      const body = isEditing
        ? {
            id: editingId,
            name: form.name.trim(),
            description: form.description.trim(),
            status: form.status,
            image: form.image,
          }
        : {
            name: form.name.trim(),
            description: form.description.trim(),
            status: form.status,
            image: form.image,
          };

      const response = await fetch("/api/products", {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save product.");
      }

      await loadProducts();

      handleCloseForm();
    } catch (error) {
      console.error("Save product error:", error);

      setError(
        error instanceof Error ? error.message : "Failed to save product."
      );
    } finally {
      setSaving(false);
    }
  };

  /* ========================= DELETE PRODUCT ========================= */

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setError("");

      const response = await fetch(`/api/products?id=${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete product.");
      }

      await loadProducts();
    } catch (error) {
      console.error("Delete product error:", error);

      setError(
        error instanceof Error ? error.message : "Failed to delete product."
      );
    }
  };

  /* ========================= DESCRIPTION EXPAND ========================= */

  const isLongDescription = (description: string) => description.length > 150;

  const handleToggleDescription = (id: number) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  /* ========================= JSX ========================= */

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white px-6 py-5 md:px-10">
        <p className="text-sm text-slate-500">Website Management</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-950">Products</h1>
      </header>

      <div className="p-6 md:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-950">
              Lift Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage products displayed on the website.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={loadProducts}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
            >
              <Plus size={18} />
              Add Product
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {showForm && (
          <div
            id="product-form"
            className="mt-8 scroll-mt-6 rounded-3xl border bg-white p-6 shadow-sm md:p-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-amber-600">
                  {editingId !== null ? "Edit Product" : "New Product"}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-950">
                  {editingId !== null ? "Update Product" : "Add Product"}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCloseForm}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Product Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Example: Premium Home Lift"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as "Active" | "Inactive",
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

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
                        <Upload size={24} className="text-amber-600" />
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

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe this lift product..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCloseForm}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>{editingId !== null ? "Update Product" : "Save Product"}</>
                )}
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="mt-8 flex items-center justify-center rounded-3xl border bg-white py-20">
            <div className="flex items-center gap-3 text-slate-500">
              <Loader2 size={22} className="animate-spin" />
              Loading products...
            </div>
          </div>
        )}

        {/* PRODUCTS — 3 GRID */}
        {!loading && (
          <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const isExpanded = expandedId === product.id;
              const hasLongDescription = isLongDescription(
                product.description || ""
              );

              return (
                <div
                  key={product.id}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition hover:shadow-lg"
                >
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-52 w-full shrink-0 object-cover"
                    />
                  ) : (
                    <div className="flex h-52 shrink-0 items-center justify-center bg-slate-100">
                      <ImageIcon size={35} className="text-slate-300" />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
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

                    {/* DESCRIPTION — fixed height when collapsed, expands on "More" */}
                    <div
                      className={`mt-4 overflow-hidden transition-[max-height] duration-300 ease-in-out ${
                        isExpanded ? "max-h-[1000px]" : "max-h-[72px]"
                      }`}
                    >
                      <p
                        className={`text-sm leading-6 text-slate-500 ${
                          isExpanded ? "" : "line-clamp-3"
                        }`}
                      >
                        {product.description}
                      </p>
                    </div>

                    {hasLongDescription && (
                      <button
                        type="button"
                        onClick={() => handleToggleDescription(product.id)}
                        className="mt-2 self-start text-sm font-semibold text-amber-600 transition hover:text-amber-700"
                      >
                        {isExpanded ? "Back" : "More"}
                      </button>
                    )}

                    {/* ACTIONS — pinned to bottom via mt-auto so cards line up */}
                    <div className="mt-auto flex gap-2 border-t pt-5">
                      <button
                        type="button"
                        onClick={() => handleEdit(product)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-100 py-2.5 text-sm font-semibold transition hover:bg-slate-200"
                      >
                        <Pencil size={16} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(product.id)}
                        className="rounded-lg bg-red-50 px-3 text-red-500 transition hover:bg-red-100"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
            <ImageIcon size={40} className="mx-auto text-slate-300" />
            <h3 className="mt-4 text-lg font-bold text-slate-950">
              No products found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Click Add Product to create your first product.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}