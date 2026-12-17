import React from "react";
import { initialProducts } from "../data/product";
import { Tag } from "lucide-react";

const availableCategories = ["All", ...new Set(initialProducts.map((p) => p.category))];

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-neutral-800 pb-5 sm:pb-6">
      <Tag className="w-5 h-5 text-gold-400 mr-1 hidden sm:block" />
      {availableCategories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold rounded-full transition duration-200 shadow-md ${
            selectedCategory === category
              ? "bg-gold-500 text-neutral-950 shadow-gold-900/30"
              : "bg-neutral-800 text-gray-300 hover:bg-neutral-700 hover:text-gold-300 border border-neutral-700"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
