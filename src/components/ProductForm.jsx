import { useState } from "react";
import Input from "./ui/Input";
import Button from "./ui/Button";
import { validateProduct } from "../utils/validators";
import { PRODUCT_CATEGORIES } from "../data/mockData";

const emptyForm = { name: "", category: "", price: "", stock: "" };

export default function ProductForm({ editingProduct, onSubmit, onCancel }) {
  const [form, setForm] = useState(editingProduct ?? emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateProduct(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    onSubmit({
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Input
        label="Product name"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="e.g. Wireless Mouse"
        error={errors.name}
      />
      <Input
        label="Category"
        as="select"
        name="category"
        value={form.category}
        onChange={handleChange}
        error={errors.category}
      >
        <option value="">Select category</option>
        {PRODUCT_CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </Input>
      <Input
        label="Price (₹)"
        name="price"
        type="number"
        min="1"
        value={form.price}
        onChange={handleChange}
        placeholder="e.g. 799"
        error={errors.price}
      />
      <Input
        label="Stock quantity"
        name="stock"
        type="number"
        min="0"
        step="1"
        value={form.stock}
        onChange={handleChange}
        placeholder="e.g. 25"
        error={errors.stock}
      />

      <div className="mt-2 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {editingProduct ? "Save changes" : "Add product"}
        </Button>
      </div>
    </form>
  );
}
