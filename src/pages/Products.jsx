import { useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { useData } from "../context/DataContext";
import usePageLoader from "../hooks/usePageLoader";
import { PRODUCT_CATEGORIES } from "../data/mockData";
import { formatCurrency } from "../utils/formatters";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import EmptyState from "../components/ui/EmptyState";
import Loader from "../components/ui/Loader";
import ProductForm from "../components/ProductForm";

const LOW_STOCK_LIMIT = 10;

const getStockInfo = (stock) => {
  if (stock === 0) return { label: "Out of stock", color: "red" };
  if (stock < LOW_STOCK_LIMIT) return { label: "Low stock", color: "amber" };
  return { label: "In stock", color: "green" };
};

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const loading = usePageLoader();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchCategory =
      categoryFilter === "all" || p.category === categoryFilter;
    const matchStock =
      stockFilter === "all" ||
      (stockFilter === "in" && p.stock >= LOW_STOCK_LIMIT) ||
      (stockFilter === "low" && p.stock > 0 && p.stock < LOW_STOCK_LIMIT) ||
      (stockFilter === "out" && p.stock === 0);
    return matchSearch && matchCategory && matchStock;
  });

  const hasFilters =
    search !== "" || categoryFilter !== "all" || stockFilter !== "all";

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("all");
    setStockFilter("all");
  };

  const openAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleSave = (data) => {
    if (editingProduct) updateProduct(editingProduct.id, data);
    else addProduct(data);
    closeModal();
  };

  const handleDelete = () => {
    deleteProduct(deletingProduct.id);
    setDeletingProduct(null);
  };

  if (loading) return <Loader />;

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Products</h2>
          <p className="text-sm text-slate-500">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus size={18} /> Add product
        </Button>
      </div>

      {/* Search + filters */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="all">All categories</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="all">All stock</option>
          <option value="in">In stock</option>
          <option value="low">Low stock</option>
          <option value="out">Out of stock</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-slate-200 bg-white">
        {filteredProducts.length === 0 ? (
          products.length === 0 ? (
            <EmptyState
              title="No products yet"
              message="Add your first product to get started."
              action={<Button onClick={openAdd}>Add product</Button>}
            />
          ) : (
            <EmptyState
              title="No products found"
              message="No product matches your search or filters."
              action={
                hasFilters && (
                  <Button variant="secondary" onClick={clearFilters}>
                    Clear filters
                  </Button>
                )
              }
            />
          )
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-180 text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Availability</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((p) => {
                  const stock = getStockInfo(p.stock);
                  return (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-slate-800">
                        {p.name}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{p.category}</td>
                      <td className="px-4 py-3 text-slate-600">
                        {formatCurrency(p.price)}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{p.stock}</td>
                      <td className="px-4 py-3">
                        <Badge color={stock.color}>{stock.label}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => openEdit(p)}
                            aria-label={`Edit ${p.name}`}
                            className="rounded p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => setDeletingProduct(p)}
                            aria-label={`Delete ${p.name}`}
                            className="rounded p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit modal */}
      <Modal
        open={modalOpen}
        title={editingProduct ? "Edit product" : "Add new product"}
        onClose={closeModal}
      >
        <ProductForm
          editingProduct={editingProduct}
          onSubmit={handleSave}
          onCancel={closeModal}
        />
      </Modal>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={!!deletingProduct}
        title="Delete product"
        message={`Are you sure you want to delete ${deletingProduct?.name}? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeletingProduct(null)}
      />
    </div>
  );
}
