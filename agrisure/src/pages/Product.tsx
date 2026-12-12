import { useState } from "react";

import ProductCard from "../components/ProductCard";
import { products } from "../data/Product";

import type { ProductCategory } from "../types/Product";

import "./Product.css";

type CategoryFilter = ProductCategory | "All";

const categories: CategoryFilter[] = [
  "All",
  "Insecticide",
  "Herbicide",
  "Fungicide",
  "Bactericide",
  "Nematicide",
];

function Products() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");

  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.activeIngredient
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="products-page">

      <section className="products-hero">
        <h1>Agricultural Products</h1>

        <p>
          Explore agricultural products and learn how they help
          protect crops from insects, weeds, and diseases.
        </p>
      </section>

      <section className="products-container">

        <div className="products-toolbar">

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

        </div>

        <div className="product-categories">

          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category === "All" ? "All Products" : category}
            </button>
          ))}

        </div>

        <div className="products-results">

          <h2>
            {selectedCategory === "All"
              ? "All Products"
              : `${selectedCategory} Products`}
          </h2>

          <p>
            {filteredProducts.length} products found
          </p>

        </div>

        {filteredProducts.length > 0 ? (

          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

        ) : (

          <div className="no-products">
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>

        )}

      </section>

    </div>
  );
}

export default Products;