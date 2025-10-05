/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProductEditForm({ id }) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    imageUrl: "",
    categoryId: "",
  });
  const [loading, setLoading] = useState(true);
  

  // ✅ Fetch product data by ID
  useEffect(() => {
    if (!id) return;

    fetch(`https://dit205-midterm.melivecode.com/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.id) {
          setForm({
            name: data.name || "",
            slug: data.slug || "",
            description: data.description || "",
            price: data.price || "",
            imageUrl: data.imageUrl || "",
            categoryId: data.category?.name || "",
          });
        } else {
          alert("❌ Product not found.");
          router.back();
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading product:", err);
        alert("⚠️ Failed to load product data.");
        setLoading(false);
      });
  }, [id, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Submit updated product
  const handleSubmit = async (e) => {
    e.preventDefault();
    

    try {
      const res = await fetch(`https://dit205-midterm.melivecode.com/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.status === "ok") {
        alert("✅ Product updated successfully!");
        router.push("/products");
      } else {
        alert("❌ Update failed. " + (data.message || ""));
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("⚠️ Error updating product.");
    } 
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 text-lg animate-pulse">Loading product...</p>
      </div>
    );

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          ✏️ Edit Product
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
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
              placeholder="e.g. denim-jeans"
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
              rows="3"
              placeholder="Write a product description..."
              value={form.description}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Price ($)
            </label>
            <input
              name="price"
              type="number"
              step="0.01"
              placeholder="Enter price"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Image URL
            </label>
            <input
              name="imageUrl"
              type="text"
              placeholder="/uploads/image.png"
              value={form.imageUrl}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Category ID */}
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
              <option value="">Select category</option>
              <option value="1">Electronics</option>
              <option value="2">Clothing</option>
              <option value="3">Books</option>
            </select>
          </div>

          {/* Image Preview */}
          {form.imageUrl && (
            <div className="mt-4 flex justify-center">
              <img
                src={form.imageUrl}
                alt="Preview"
                className="w-48 h-48 object-cover rounded-xl border shadow-md"
              />
            </div>
          )}
          

          {/* Submit Buttons */}
          <div className="pt-6 flex justify-between gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="w-1/2 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition duration-300 shadow-md"
            >
              ← Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="w-1/2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md disabled:opacity-50"
            >
              {saving ? "Saving..." : "💾 Save Changes"}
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
