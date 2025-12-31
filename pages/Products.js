// src/pages/Products.js
import React, { useState, useEffect } from "react";
import "../styles/Products.css";

const API_PRODUCTS = "http://localhost:5000/api/products";
const API_CATEGORIES = "http://localhost:5000/api/categories";

// sizes for known *category names* (backwards compatible)
const legacySizeOptions = {
  "T-Shirts": ["S", "M", "L", "XL", "XXL"],
  Pants: ["30", "31", "32", "33", "34", "36", "38", "40"],
  Shoes: ["40", "41", "42", "43", "44", "45"],
};

// NEW: sizes for size patterns coming from DB (sizePattern column)
const patternSizes = {
  TSHIRT: ["S", "M", "L", "XL", "XXL"],
  PANTS: ["30", "31", "32", "33", "34", "36", "38", "40"],
  SHOES: ["40", "41", "42", "43", "44", "45"],
};

function Products({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [categoriesMeta, setCategoriesMeta] = useState([]); // NEW
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSizes, setSelectedSizes] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        // products
        const resP = await fetch(API_PRODUCTS);
        const dataP = await resP.json();
        setProducts(dataP);

        // NEW: categories (with size info)
        const resC = await fetch(API_CATEGORIES);
        const dataC = await resC.json();
        setCategoriesMeta(dataC);
      } catch (err) {
        console.error("Error fetching products or categories:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const handleSizeChange = (id, size) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [id]: size,
    }));
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  // 🔹 Build categories dynamically from products + "All"
  const dynamicCategories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))).filter(Boolean),
  ];

   // NEW: get sizes for a category using DB info first, then fallback
  const getSizesForCategory = (categoryName) => {
    // 1) if admin defined sizePattern/customSizes for this category
    const meta = categoriesMeta.find((c) => c.name === categoryName);

    if (meta && meta.sizePattern) {
      const pattern = String(meta.sizePattern).toUpperCase();

      if (pattern === "CUSTOM" && meta.customSizes) {
        return String(meta.customSizes)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }

      if (patternSizes[pattern]) {
        return patternSizes[pattern];
      }
    }

    // 2) fallback to old hard-coded per-category sizes by name
    if (legacySizeOptions[categoryName]) {
      return legacySizeOptions[categoryName];
    }

    // 3) ultimate fallback
    return ["One Size"];
  };


  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const searchText =
      (product.name + " " + product.type + " " + product.category).toLowerCase();

    const matchesSearch = searchText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const handleAddClick = (product) => {
    const sizes = getSizesForCategory(product.category); 
    const defaultSize = sizes[0];
    const size = selectedSizes[product.id] || defaultSize;

    if (onAddToCart) {
      onAddToCart({ ...product, size });
    }
  };

  return (
    <section className="products">
      <div className="products-header">
        <h2>Products</h2>

        {/* SEARCH BAR */}
        <input
          type="text"
          placeholder="Search products..."
          onChange={handleSearch}
          className="products-search"
        />

        <p>Choose category and add to your MenStyle cart.</p>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="products-filters">
        {dynamicCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={
              cat === activeCategory
                ? "filter-btn filter-btn-active"
                : "filter-btn"
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="products-empty">Loading products...</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.length === 0 ? (
            <p className="products-empty">No products found.</p>
          ) : (
            filteredProducts.map((product) => {
              const sizes = getSizesForCategory(product.category); 

              return (
                <div className="product-card" key={product.id}>
                  <div className="product-image-wrapper">
                    {product.image ? (
                      <img src={product.image} alt={product.name} />
                    ) : (
                      <div className="product-no-image">No image</div>
                    )}
                  </div>

                  <div className="product-body">
                    <h3>{product.name}</h3>
                    <p className="product-category">
                      {product.category} · {product.type}
                    </p>
                    <p className="product-price">${product.price}</p>

                    <div className="product-size-row">
                      <label htmlFor={`size-${product.id}`}>Size:</label>
                      <select
                        id={`size-${product.id}`}
                        value={selectedSizes[product.id] || sizes[0]}
                        onChange={(e) =>
                          handleSizeChange(product.id, e.target.value)
                        }
                      >
                        {sizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      className="btn-primary product-btn"
                      onClick={() => handleAddClick(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </section>
  );
}

export default Products;
