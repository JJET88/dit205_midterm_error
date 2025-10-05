/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";

export default function ProductForm() {
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    imageUrl: "",
    categoryId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // consloe.log(form)
  
    try {
      const res = await fetch("https://dit205-midterm.melivecode.com/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          categoryId: Number(form.categoryId),
        }),
      });

      const data = await res.json();
      if (res.ok && data.status === "ok") {
        alert("✅ Product created successfully!");
        setForm({
          name: "",
          slug: "",
          description: "",
          price: "",
          imageUrl: "",
          categoryId: "",
        });
      } else {
        alert("❌ Failed to create product. " + (data.message || ""));
      }
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Error submitting form.");
    }
  };
//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const res = await fetch("https://dit205-midterm.melivecode.com/api/products", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         ...form,
//         categoryId: Number(form.categoryId),
//       }),
//     });

//     const data = await res.json();
//     console.log("Response:", data);

//     if (res.ok) {
//       alert("✅ Product created successfully!");
//       setForm({
//         name: "",
//         slug: "",
//         description: "",
//         price: "",
//         imageUrl: "",
//         categoryId: "",
//       });
//     } else {
//       alert("❌ Failed to create product. " + (data.message || ""));
//     }
//   } catch (err) {
//     console.error("Error:", err);
//     alert("❌ Error submitting form.");
//   }
// };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          🛒 Create New Product
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Product Name
            </label>
            <input
              name="name"
              type="text"
              placeholder="Enter product name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Slug */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Slug
            </label>
            <input
              name="slug"
              type="text"
              placeholder="unique-product-slug"
              value={form.slug}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Description
            </label>
            <textarea
              name="description"
              placeholder="Enter product description..."
              value={form.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            ></textarea>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Price (USD)
            </label>
            <input
              name="price"
              type="number"
              step="0.01"
              placeholder="59.99"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Category
            </label>
            <select
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Category</option>
              <option value="1">Electronics</option>
              <option value="2">Clothing</option>
              <option value="3">Books</option>
            </select>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Image URL
            </label>
            <input
              name="imageUrl"
              type="text"
              placeholder="https://example.com/product.png"
              value={form.imageUrl}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {/* Live image preview */}
            {form.imageUrl && (
              <div className="mt-4 flex justify-center">
                <img
                  src={form.imageUrl}
                  alt="Preview"
                  className="w-48 h-48 object-cover rounded-lg border shadow-sm"
                  onError={(e) =>
                    (e.currentTarget.style.display = "none")
                  }
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4">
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
