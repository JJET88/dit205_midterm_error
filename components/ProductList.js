
/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useEffect } from "react";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const productsPerPage = 8;

  const BIN_ID = "68e392a7d0ea881f409718ba";
  const MASTER_KEY = "$2a$10$P9e89oR1.RxWeATVo06Hi.MdaLixPxzjfS9zuYME7oe.50nSrIj3G";

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
        headers: { "X-Master-Key": MASTER_KEY },
      });
      const data = await res.json();
      setProducts(data.record || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      // Remove product locally
      const updatedProducts = products.filter((p) => p.id !== id);

      // Update JSONBin
      const res = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
        method: "PUT",
        headers: {
          "X-Master-Key": MASTER_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProducts),
      });

      if (!res.ok) throw new Error("Failed to delete product");

      setProducts(updatedProducts);
      alert("✅ Product deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to delete product.");
    }
  };

  // Category list
  const categories = ["All", ...new Set(products.map((p) => p.category || "Uncategorized"))];

  // Filter products
  const filteredProducts = products.filter(
    (p) =>
      p.title?.toLowerCase().includes(query.toLowerCase()) &&
      (selectedCategory === "All" || p.category === selectedCategory)
  );

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  if (loading)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="animate-pulse text-blue-600 text-2xl font-semibold">Loading products...</div>
      </div>
    );

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
  <h1 className="text-4xl font-extrabold text-blue-700 tracking-tight drop-shadow-sm">
    🛍️ Product Catalog
  </h1>
  <a href={`/products/create`}
    className="mt-4 sm:mt-0 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition font-medium shadow-md hover:shadow-lg"
  >
    ➕ Create Product
  </a>
</div>

{/* Category Filter */}
<div className="flex flex-wrap justify-center gap-3 mb-6">
  {categories.map((cat) => (
    <button
      key={cat}
      onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
      className={`px-4 py-2 rounded-lg font-medium transition shadow ${
        selectedCategory === cat
          ? "bg-blue-600 text-white"
          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
      }`}
    >
      {cat}
    </button>
  ))}
</div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 mb-10">
        <input
          type="text"
          placeholder="Search for amazing products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-2/3 lg:w-1/2 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm text-gray-700"
        />
        <div className="flex gap-2 justify-center sm:justify-start">
          <button
            onClick={() => { setQuery(search); setCurrentPage(1); }}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-medium shadow-md hover:shadow-lg"
          >
            🔍 Search
          </button>
          <button
            onClick={() => { setQuery(""); setSearch(""); setCurrentPage(1); }}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition font-medium shadow-md hover:shadow-lg"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Product Grid */}
      {currentProducts.length === 0 ? (
        <div className="text-center text-gray-600 text-lg mt-10">No products found.</div>
      ) : (
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {currentProducts.map((p) => (
            <li
              key={p.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col group border border-gray-100 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image || p.imageUrl}
                  alt={p.title || p.name}
                  className="w-full h-64 object-contain bg-gray-50 transform hover:scale-105 transition duration-300"
                />
                {p.category && (
                  <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-md shadow">
                    {p.category}
                  </span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <h2 className="text-lg font-semibold text-gray-800 mb-1 truncate">{p.title || p.name}</h2>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{p.description}</p>

                {p.rating && (
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span
                        key={i}
                        className={`text-yellow-400 ${i < Math.round(p.rating?.rate) ? "opacity-100" : "opacity-30"}`}
                      >
                        ★
                      </span>
                    ))}
                    <span className="text-sm text-gray-500 ml-1">({p.rating?.count} reviews)</span>
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-600">${p.price}</span>
                  <div className="flex gap-2">
                    <a
                      href={`/products/${p.id}`}
                      className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition shadow"
                    >
                      View
                    </a>
                    <a
                      href={`/products/${p.id}/edit`}
                      className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition shadow"
                    >
                      Edit
                    </a>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition shadow"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-10">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition"
          >
            Previous
          </button>
          <span className="text-gray-700 font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition"
          >
            Next
          </button>
        </div>
      )}

      <footer className="text-center text-gray-400 text-sm mt-16">
        © {new Date().getFullYear()} Product Catalog by DIT205. All rights reserved.
      </footer>
    </div>
  );
}
