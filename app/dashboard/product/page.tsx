"use client";

import { Search, ChevronDown, Filter, Plus } from "lucide-react";
import { ProductTable } from "@/components/dashboard/product-table";
import { useState } from "react";

const DUMMY_PRODUCTS = [
  {
    id: "1",
    name: "FundFlex - Finance Management UI Kit",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/6587d9ea6e1c12e8592a77959f50ae6e8c72cc44?width=104",
    category: "UI Kit",
    price: 49,
    stock: 156,
    sales: 1230,
    trend: "up" as const,
    trendValue: 12,
  },
  {
    id: "2",
    name: "Rently - Rental App UI Kit",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/1a6b22e7269c4de7b016e163e00ba5ba6db58efb?width=104",
    category: "UI Kit",
    price: 39,
    stock: 89,
    sales: 567,
    trend: "up" as const,
    trendValue: 8,
  },
  {
    id: "3",
    name: "Taskly - Task Management App UI Kit",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/90994ac367d4cddf3ff3aac39d264fa32880ff59?width=104",
    category: "UI Kit",
    price: 44,
    stock: 203,
    sales: 892,
    trend: "down" as const,
    trendValue: 5,
  },
  {
    id: "4",
    name: "Dashboard UI Kit",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/a8e995bb4ae9852da35f2880f3b63b3a0ced48ca?width=104",
    category: "UI Kit",
    price: 59,
    stock: 45,
    sales: 1456,
    trend: "up" as const,
    trendValue: 15,
  },
  {
    id: "5",
    name: "E-Commerce Platform Template",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/6587d9ea6e1c12e8592a77959f50ae6e8c72cc44?width=104",
    category: "Template",
    price: 79,
    stock: 34,
    sales: 678,
    trend: "down" as const,
    trendValue: 3,
  },
  {
    id: "6",
    name: "SaaS Dashboard Template",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/1a6b22e7269c4de7b016e163e00ba5ba6db58efb?width=104",
    category: "Template",
    price: 99,
    stock: 12,
    sales: 2341,
    trend: "up" as const,
    trendValue: 22,
  },
];

export default function ProductPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "UI Kit", "Template"];
  const filteredProducts = DUMMY_PRODUCTS.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.96px] text-black">
            Products
          </h1>
          <p className="text-text-secondary mt-1">
            {filteredProducts.length} products found
          </p>
        </div>
        <button className="flex items-center gap-2 h-[38px] px-5 py-3.5 rounded-lg bg-brand-primary-400 text-white hover:bg-opacity-90 transition-all font-semibold">
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Search */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white border border-brand-gray-200 flex-1">
          <Search className="w-5 h-5 text-text-placeholder" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-[13px] font-medium outline-none placeholder:text-text-placeholder"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                selectedCategory === category
                  ? "bg-brand-primary-400 text-white"
                  : "bg-white border border-brand-gray-200 text-text-secondary hover:border-brand-primary-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* More Filters */}
        <button className="flex items-center gap-1 h-[38px] px-4 py-2 rounded-lg border border-brand-gray-200 bg-white hover:bg-gray-50 transition-colors">
          <Filter className="w-4 h-4 text-text-placeholder" />
          <span className="text-[13px] font-semibold text-text-secondary">
            Filter
          </span>
          <ChevronDown className="w-4 h-4 text-text-placeholder" />
        </button>
      </div>

      {/* Product Table */}
      <ProductTable products={filteredProducts} />

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6 px-4">
        <p className="text-[13px] text-text-secondary">
          Showing {filteredProducts.length} of {DUMMY_PRODUCTS.length} products
        </p>
        <div className="flex items-center gap-2">
          <button className="px-3 py-2 rounded-lg border border-brand-gray-200 hover:bg-gray-50 transition-colors">
            Previous
          </button>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className={`w-8 h-8 rounded-lg text-[13px] font-semibold transition-all ${
                  page === 1
                    ? "bg-brand-primary-400 text-white"
                    : "border border-brand-gray-200 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          <button className="px-3 py-2 rounded-lg border border-brand-gray-200 hover:bg-gray-50 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
