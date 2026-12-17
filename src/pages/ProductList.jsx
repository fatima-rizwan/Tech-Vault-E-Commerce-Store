import React, { useState } from "react";
import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

const ProductList = () => {
  const { products } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterProducts = products.filter((product) => {
    const searchableText = `${product.name} ${product.description || ""}`.toLowerCase();
    const matchesSearch = searchableText.includes(searchTerm.trim().toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-6 sm:pt-8">
      <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

      <h2 className="text-xl sm:text-2xl font-extrabold mx-auto px-1 sm:px-4 pt-4">
        Featured Gear ({filterProducts.length} Items)
      </h2>

      {filterProducts.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-stretch">
          {filterProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 px-5 py-12 text-center">
          <p className="text-lg font-semibold text-white">No products found</p>
          <p className="mt-2 text-sm text-gray-400">Try another search term or select a different category.</p>
          <button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }} className="mt-5 rounded-full bg-gold-500 px-5 py-2.5 font-semibold text-neutral-950 hover:bg-gold-400 transition">
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductList;
