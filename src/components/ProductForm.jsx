import { useEffect, useState } from "react";

const ProductForm = ({ onSubmit, editingProduct, onCancel }) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setForm(editingProduct);
    }
  }, [editingProduct]);

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.price || isNaN(form.price))
      newErrors.price = "Valid price is required";
    if (!form.category.trim())
      newErrors.category = "Category is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...form,
      id: editingProduct?.id,
      createdAt: editingProduct?.createdAt,
    });

    setForm({
      name: "",
      price: "",
      category: "",
      stock: "",
      description: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-900 p-6 rounded-xl border border-zinc-700 max-w-xl mx-auto">
      <h2 className="text-xl font-bold text-amber-500 mb-4">
        {editingProduct ? "Edit Product" : "Add Product"}
      </h2>

      {["name", "price", "category", "stock"].map((field) => (
        <div key={field} className="mb-3">
          <input type={field === "price" || field === "stock" ? "number" : "text"} placeholder={field.toUpperCase()} value={form[field]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}className="w-full p-3 bg-zinc-800 text-white rounded border border-zinc-700"/>
                {errors[field] && (
                <p className="text-red-400 text-sm">{errors[field]}</p>
            )}
        </div>
      ))}
      <textarea
        placeholder="DESCRIPTION (optional)"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}className="w-full p-3 bg-zinc-800 text-white rounded border border-zinc-700 mb-4"/>
        <div className="flex gap-3">
            <button className="bg-amber-500 px-4 py-2 rounded font-bold">
            {editingProduct ? "Update" : "Add"}
            </button>
            {editingProduct && (
            <button type="button" onClick={onCancel} className="bg-zinc-700 px-4 py-2 rounded text-white">Cancel</button>
            )}
        </div>
    </form>
  );
};

export default ProductForm;
