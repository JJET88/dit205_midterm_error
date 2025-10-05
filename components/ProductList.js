/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useEffect } from "react";

export default function ProductList() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [search, setSearch] = useState("");
	const [query, setQuery] = useState("");

	useEffect(() => {
		setLoading(true);
		let url = `https://dit205-midterm.melivecode.com/api/products`;
		if (query) url = `${url}?search=${encodeURIComponent(query)}`;

		fetch(url)
			.then((res) => res.json())
			.then((json) => {
				setProducts(json.data || []);
				setLoading(false);
			})
			.catch(() => setLoading(false));
	}, [query]);

	if (loading) {
		return (
			<div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
				<div className="animate-pulse text-blue-600 text-2xl font-semibold">
					Loading products...
				</div>
			</div>
		);
	}

	return (
		<div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
			{/* Header */}
			<h1 className="text-4xl font-extrabold mb-10 text-center text-blue-700 tracking-tight drop-shadow-sm">
				🛍️ Product Catalog
			</h1>

			{/* Search Bar */}
			<div className="flex flex-col sm:flex-row justify-center gap-3 mb-10">
				<input
					type="text"
					placeholder="Search for amazing products..."
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					className="w-full sm:w-2/3 lg:w-1/2 p-3 border border-gray-300 rounded-xl 
          focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm text-gray-700"
				/>
				<div className="flex gap-2 justify-center sm:justify-start">
					<button
						onClick={() => setQuery(search)}
						className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 
            transition font-medium shadow-md hover:shadow-lg"
					>
						🔍 Search
					</button>
					<button
						onClick={() => {
							setQuery("");
							setSearch("");
						}}
						className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 
            transition font-medium shadow-md hover:shadow-lg"
					>
						Reset
					</button>
				</div>
			</div>

			{/* Product Grid */}
			{products.length === 0 ? (
				<div className="text-center text-gray-600 text-lg mt-10">
					No products found. Try another search.
				</div>
			) : (
				<ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{products.map((p) => (
						<li
							key={p.id}
							className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 
              flex flex-col group border border-gray-100 overflow-hidden"
						>
							{/* Product Image */}
							<div className="relative overflow-hidden">
								<img
									src={
										p.imageUrl
											? `https://dit205-midterm.melivecode.com${p.imageUrl}`
											: "/default-image.png"
									}
									alt={p.name}
									onError={(e) => (e.target.src = "/default-image.png")}
									className="w-full max-w-sm h-auto rounded-2xl shadow-md object-cover transform hover:scale-105 transition duration-300"

								/>
								<span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-md shadow">
									{p.category?.name || "Uncategorized"}
								</span>
							</div>

							{/* Product Details */}
							<div className="p-5 flex flex-col flex-grow">
								<h2 className="text-lg font-semibold text-gray-800 mb-1 truncate">
									{p.name}
								</h2>
								<p className="text-sm text-gray-500 mb-3 line-clamp-2">
									{p.description}
								</p>

								<div className="mt-auto flex items-center justify-between">
									<span className="text-lg font-bold text-blue-600">
										${p.price}
									</span>
									<div className="flex gap-2">
										<a
											href={`/products/${p.id}`}
											className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg 
                      hover:bg-blue-600 transition shadow"
										>
											View
										</a>
										<a
											href={`/products/${p.id}/edit`}
											className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg 
                      hover:bg-gray-200 transition shadow"
										>
											Edit
										</a>
									</div>
								</div>
							</div>
						</li>
					))}
				</ul>
			)}

			{/* Footer */}
			<footer className="text-center text-gray-400 text-sm mt-16">
				© {new Date().getFullYear()} Product Catalog by DIT205. All rights
				reserved.
			</footer>
		</div>
	);
}
