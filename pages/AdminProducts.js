// src/pages/AdminProducts.js
import React, { useEffect, useState } from "react";
import "../styles/AdminProducts.css";
import { useNavigate } from "react-router-dom";


const API_PRODUCTS = "http://localhost:5000/api/products";
const API_CATEGORIES = "http://localhost:5000/api/categories";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); // from DB
const navigate = useNavigate();
  const [form, setForm] = useState({
    id: null,
    name: "",
    category: "",
    type: "",
    price: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);

  // ========= CATEGORY MANAGER STATE =========
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategorySizePattern, setNewCategorySizePattern] =
    useState("TSHIRT"); // TSHIRT | PANTS | SHOES | CUSTOM
  const [newCategoryCustomSizes, setNewCategoryCustomSizes] = useState("");
  const [catLoading, setCatLoading] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState(null); // NEW

  const loadProducts = async () => {
    try {
      const res = await fetch(API_PRODUCTS);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error loading products:", err);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await fetch(API_CATEGORIES);
      const data = await res.json();
      setCategories(data);

      // if form has no category yet, pick first one
      if (!form.category && data.length > 0) {
        setForm((prev) => ({ ...prev, category: data[0].name }));
      }
    } catch (err) {
      console.error("Error loading categories:", err);
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0] || null);
  };

  const resetForm = () => {
    setForm({
      id: null,
      name: "",
      category: categories[0]?.name || "",
      type: "",
      price: "",
    });
    setImageFile(null);
    setEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("category", form.category);
      formData.append("type", form.type);
      formData.append("price", form.price);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      let url = API_PRODUCTS;
      let method = "POST";

      if (editing && form.id) {
        url = `${API_PRODUCTS}/${form.id}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        body: formData,
      });

      if (!res.ok) {
        console.error("Error saving product");
      }

      await loadProducts();
      resetForm();
    } catch (err) {
      console.error("Error submitting product:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditing(true);
    setForm({
      id: product.id,
      name: product.name,
      category: product.category,
      type: product.type,
      price: product.price,
    });
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const res = await fetch(`${API_PRODUCTS}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        console.error("Error deleting product");
      }
      await loadProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  // ========== CATEGORY MANAGER HANDLERS ==========

  const resetCategoryForm = () => {
    setNewCategoryName("");
    setNewCategorySizePattern("TSHIRT");
    setNewCategoryCustomSizes("");
    setEditingCategoryId(null);
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    setCatLoading(true);
    try {
      const body = {
        name: newCategoryName,
        sizePattern: newCategorySizePattern,
        customSizes:
          newCategorySizePattern === "CUSTOM"
            ? newCategoryCustomSizes
            : null,
      };

      let url = API_CATEGORIES;
      let method = "POST";

      // if we are editing -> PUT /api/categories/:id
      if (editingCategoryId) {
        url = `${API_CATEGORIES}/${editingCategoryId}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const msg = await res.json().catch(() => null);
        console.error("Error saving category", msg || "");
        alert(msg?.message || "Error saving category");
      }

      resetCategoryForm();
      await loadCategories();
    } catch (err) {
      console.error("Error saving category:", err);
    } finally {
      setCatLoading(false);
    }
  };

  const handleDeleteCategory = async (id, name) => {
    if (
      !window.confirm(
        `Delete category "${name}"?\n\nNote: You must first move or delete products that use this category.`
      )
    ) {
      return;
    }

    try {
      const res = await fetch(`${API_CATEGORIES}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const msg = await res.json().catch(() => null);
        console.error("Error deleting category", msg || "");
        alert(msg?.message || "Error deleting category");
      }

      await loadCategories();

      // if current form category was deleted, reset to first category if exists
      setForm((prev) => {
        if (prev.category === name) {
          const fallback = categories.filter((c) => c.id !== id)[0];
          return { ...prev, category: fallback ? fallback.name : "" };
        }
        return prev;
      });
    } catch (err) {
      console.error("Error deleting category:", err);
    }
  };

  // NEW: start editing a category (name + sizes)
  const handleEditCategory = (cat) => {
    setEditingCategoryId(cat.id);
    setNewCategoryName(cat.name);
    setNewCategorySizePattern(cat.sizePattern || "TSHIRT");
    setNewCategoryCustomSizes(
      cat.sizePattern === "CUSTOM" ? cat.customSizes || "" : ""
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="admin-page">
     <header className="admin-header admin-header-with-actions">
  <div>
    <h1>MenStyle Admin</h1>
    <p>Manage products, categories, and images.</p>
  </div>

  <button
    className="btn-secondary admin-messages-btn"
    onClick={() => navigate("/admin/messages")}
  >
    📩 Contact Messages
  </button>
</header>


      {/* ========== CATEGORY MANAGER ========== */}
      <section className="admin-form-section">
        <h2>{editingCategoryId ? "Edit category" : "Categories"}</h2>
        <form
          className="admin-form admin-categories-form"
          onSubmit={handleCategorySubmit}
        >
          <div className="admin-form-row">
            <label>{editingCategoryId ? "Category name" : "New category name"}</label>
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="e.g. Hoodies"
            />
          </div>

          <div className="admin-form-row admin-category-size-row">
            <label>Size type</label>
            <select
              value={newCategorySizePattern}
              onChange={(e) => setNewCategorySizePattern(e.target.value)}
            >
              <option value="TSHIRT">T-Shirts sizes (S, M, L...)</option>
              <option value="PANTS">Pants sizes (30, 32...)</option>
              <option value="SHOES">Shoes sizes (40-45)</option>
              <option value="CUSTOM">Custom sizes</option>
            </select>
          </div>

          {newCategorySizePattern === "CUSTOM" && (
            <div className="admin-form-row admin-category-custom-row">
              <label>Custom sizes (comma separated)</label>
              <input
                type="text"
                value={newCategoryCustomSizes}
                onChange={(e) => setNewCategoryCustomSizes(e.target.value)}
                placeholder="e.g. XS,S,M,L,XL"
              />
            </div>
          )}

          <div className="admin-form-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={catLoading || !newCategoryName.trim()}
            >
              {catLoading
                ? editingCategoryId
                  ? "Saving..."
                  : "Adding..."
                : editingCategoryId
                ? "Update category"
                : "Add category"}
            </button>

            {editingCategoryId && (
              <button
                type="button"
                className="btn-secondary"
                onClick={resetCategoryForm}
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>

        <div className="admin-categories-list">
          {categories.length === 0 ? (
            <p>No categories yet.</p>
          ) : (
            categories.map((cat) => (
              <div key={cat.id} className="admin-category-pill">
                <span>{cat.name}</span>
                {cat.sizePattern && (
                  <span className="admin-category-size-tag">
                    {cat.sizePattern === "TSHIRT" && "T-Shirts"}
                    {cat.sizePattern === "PANTS" && "Pants"}
                    {cat.sizePattern === "SHOES" && "Shoes"}
                    {cat.sizePattern === "CUSTOM" &&
                      `Custom: ${cat.customSizes || ""}`}
                  </span>
                )}

                <button
                  type="button"
                  className="cat-edit"
                  onClick={() => handleEditCategory(cat)}
                >
                  ✎
                </button>

                <button
                  type="button"
                  className="cat-delete"
                  onClick={() => handleDeleteCategory(cat.id, cat.name)}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ========== PRODUCT FORM ========== */}
      <section className="admin-form-section">
        <h2>{editing ? "Edit product" : "Add new product"}</h2>
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-row">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Basic White T-Shirt"
              required
            />
          </div>

          <div className="admin-form-row">
            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-form-row">
            <label>Type</label>
            <input
              type="text"
              name="type"
              value={form.type}
              onChange={handleChange}
              placeholder="Slim / Polo / Casual..."
              required
            />
          </div>

          <div className="admin-form-row">
            <label>Price ($)</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="admin-form-row">
            <label>Image</label>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <small>Choose from your device (phone, laptop, etc.).</small>
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading
                ? "Saving..."
                : editing
                ? "Update product"
                : "Add product"}
            </button>
            {editing && (
              <button
                type="button"
                className="btn-secondary"
                onClick={resetForm}
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </section>

      {/* ========== PRODUCT LIST ========== */}
      <section className="admin-list-section">
        <h2>All products</h2>
        <div className="admin-products-grid">
          {products.map((p) => (
            <div key={p.id} className="admin-product-card">
              <div className="admin-product-image">
                {p.image ? (
                  <img src={p.image} alt={p.name} />
                ) : (
                  <span>No image</span>
                )}
              </div>
              <div className="admin-product-body">
                <h3>{p.name}</h3>
                <p>
                  {p.category} · {p.type}
                </p>
                <p className="admin-product-price">${p.price}</p>
                <div className="admin-card-actions">
                  <button onClick={() => handleEdit(p)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {products.length === 0 && <p>No products yet.</p>}
        </div>
      </section>
    </div>
  );
}

export default AdminProducts;
