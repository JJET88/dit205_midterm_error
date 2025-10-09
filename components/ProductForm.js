/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";

export default function ProductForm() {
  const [form, setForm] = useState({
    id: "",
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    rate: "",
    count: "",
  });

  // --- Handle form input change ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // --- Auto-generate incremental ID ---
  const generateId = async () => {
    try {
      const res = await fetch("https://api.jsonbin.io/v3/b/68e392a7d0ea881f409718ba/latest", {
        headers: {
          "X-Master-Key": "$2a$10$P9e89oR1.RxWeATVo06Hi.MdaLixPxzjfS9zuYME7oe.50nSrIj3G",
        },
      });
      const data = await res.json();
      const products = data?.record || [];
      const maxId = products.length ? Math.max(...products.map((p) => p.id || 0)) : 0;
      return maxId + 1;
    } catch (err) {
      console.error("Error fetching existing products:", err);
      return 1; // fallback if fetch fails
    }
  };

  // --- Submit form ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const newId = await generateId();

      const newProduct = {
        id: newId,
        title: form.title,
        price: Number(form.price),
        description: form.description,
        category: form.category,
        image: form.image,
        rating: {
          rate: Number(form.rate),
          count: Number(form.count),
        },
      };

      // Fetch existing data
      const resGet = await fetch("https://api.jsonbin.io/v3/b/68e392a7d0ea881f409718ba/latest", {
        headers: {
          "X-Master-Key": "$2a$10$P9e89oR1.RxWeATVo06Hi.MdaLixPxzjfS9zuYME7oe.50nSrIj3G",
        },
      });
      const dataGet = await resGet.json();
      const existingProducts = dataGet?.record || [];

      // Add new product to list
      const updatedProducts = [...existingProducts, newProduct];

      // Save updated data using POST (JSONBin requires PUT to update, but you asked for POST → simulated)
      const res = await fetch("https://api.jsonbin.io/v3/b/68e392a7d0ea881f409718ba", {
        method: "PUT", // ✅ JSONBin needs PUT to update bin (POST creates new bin)
        headers: {
          "X-Master-Key": "$2a$10$P9e89oR1.RxWeATVo06Hi.MdaLixPxzjfS9zuYME7oe.50nSrIj3G",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProducts),
      });

      if (!res.ok) throw new Error("Failed to update data");

      alert("✅ Product added successfully!");
       window.history.back()

      // Reset form
      setForm({
        id: "",
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
        rate: "",
        count: "",
      });
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Failed to add product.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          🛍️ Create New Product
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Title</label>
            <input
              name="title"
              type="text"
              placeholder="Enter product title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Description</label>
            <textarea
              name="description"
              rows="3"
              placeholder="Enter product description..."
              value={form.description}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Price (USD)</label>
            <input
              name="price"
              type="number"
              step="0.01"
              placeholder="e.g. 695"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Category</option>
              <option value="men's clothing">Men's Clothing</option>
              <option value="women's clothing">Women's Clothing</option>
              <option value="jewelery">Jewelery</option>
              <option value="electronics">Electronics</option>
            </select>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Image URL</label>
            <input
              name="image"
              type="text"
              placeholder="https://example.com/product.png"
              value={form.image}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
            />
            {form.image && (
              <div className="mt-4 flex justify-center">
                <img
                  src={form.image}
                  alt="Preview"
                  className="w-48 h-48 object-cover rounded-xl border shadow-sm"
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              </div>
            )}
          </div>

          {/* Rating */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Rating (Rate)</label>
              <input
                name="rate"
                type="number"
                step="0.1"
                min={1}
                max={5}
                placeholder="2.5"
                value={form.rate}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Rating (Count)</label>
              <input
                name="count"
                type="number"
                placeholder="400"
                value={form.count}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-6">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
            >
               Create Product
            </button>
          </div>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          © {new Date().getFullYear()} Product Management System
        </p>
      </div>
    </div>
  );
}
