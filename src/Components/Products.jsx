import React, { useState } from 'react'

const Products = () => {

    
  const products = [
    {
      id: 1,
      name: "Men's Casual Shirt",
      brand: "Zudio",
      category: "Mens",
      price: 899,
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400",
      rating: 4.2,
      inStock: true,
    },
    {
      id: 2,
      name: "Women's Floral Dress",
      brand: "Zara",
      category: "Womens",
      price: 2499,
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
      rating: 4.6,
      inStock: true,
    },
    {
      id: 3,
      name: "Kids Denim Jacket",
      brand: "Zudio",
      category: "Kids",
      price: 1299,
      image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e7?w=400",
      rating: 4.3,
      inStock: true,
    },
    {
      id: 4,
      name: "Men's Leather Wallet",
      brand: "Louis Vuitton",
      category: "Mens",
      price: 8999,
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
      rating: 4.9,
      inStock: true,
    },
    {
      id: 5,
      name: "Women's Handbag",
      brand: "Louis Vuitton",
      category: "Womens",
      price: 12999,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
      rating: 4.8,
      inStock: true,
    },
    {
      id: 6,
      name: "Kids Sneakers",
      brand: "Zara",
      category: "Kids",
      price: 1599,
      image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400",
      rating: 4.4,
      inStock: true,
    },
    {
      id: 7,
      name: "Men's Winter Jacket",
      brand: "Zara",
      category: "Mens",
      price: 4299,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
      rating: 4.7,
      inStock: true,
    },
    {
      id: 8,
      name: "Women's Sunglasses",
      brand: "Louis Vuitton",
      category: "Womens",
      price: 6499,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400",
      rating: 4.5,
      inStock: false,
    },
    {
      id: 9,
      name: "Kids T-Shirt Pack",
      brand: "Zudio",
      category: "Kids",
      price: 799,
      image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400",
      rating: 4.1,
      inStock: true,
    },
    {
      id: 10,
      name: "Men's Running Shoes",
      brand: "Zara",
      category: "Mens",
      price: 3299,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      rating: 4.6,
      inStock: true,
    },
    {
      id: 11,
      name: "Women's Evening Gown",
      brand: "Zara",
      category: "Womens",
      price: 5999,
      image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400",
      rating: 4.8,
      inStock: true,
    },
    {
      id: 12,
      name: "Kids Backpack",
      brand: "Zudio",
      category: "Kids",
      price: 699,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
      rating: 4.0,
      inStock: true,
    },
    {
      id: 13,
      name: "Men's Formal Suit",
      brand: "Louis Vuitton",
      category: "Mens",
      price: 15999,
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
      rating: 4.9,
      inStock: true,
    },
    {
      id: 14,
      name: "Women's Casual Jeans",
      brand: "Zudio",
      category: "Womens",
      price: 1199,
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400",
      rating: 4.3,
      inStock: true,
    },
    {
      id: 15,
      name: "Kids Winter Cap",
      brand: "Zara",
      category: "Kids",
      price: 499,
      image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=400",
      rating: 4.2,
      inStock: true,
    },
    {
      id: 16,
      name: "Men's Belt",
      brand: "Louis Vuitton",
      category: "Mens",
      price: 7299,
      image: "https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=400",
      rating: 4.7,
      inStock: true,
    },
    {
      id: 17,
      name: "Women's Scarf",
      brand: "Zara",
      category: "Womens",
      price: 899,
      image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400",
      rating: 4.4,
      inStock: true,
    },
    {
      id: 18,
      name: "Kids School Shoes",
      brand: "Zudio",
      category: "Kids",
      price: 1099,
      image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400",
      rating: 4.5,
      inStock: true,
    },
    {
      id: 19,
      name: "Men's Sports Watch",
      brand: "Zara",
      category: "Mens",
      price: 2999,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
      rating: 4.3,
      inStock: false,
    },
    {
      id: 20,
      name: "Women's Pearl Necklace",
      brand: "Louis Vuitton",
      category: "Womens",
      price: 9999,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400",
      rating: 4.8,
      inStock: true,
    },{
    id: 21,
    name: "Kids Raincoat",
    brand: "Zara",
    category: "Kids",
    price: 899,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400",
    rating: 4.1,
    inStock: true,
  },
  {
    id: 22,
    name: "Men's Polo T-Shirt",
    brand: "Zudio",
    category: "Mens",
    price: 799,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400",
    rating: 4.2,
    inStock: true,
  },
  {
    id: 23,
    name: "Women's High Heels",
    brand: "Zara",
    category: "Womens",
    price: 3499,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400",
    rating: 4.6,
    inStock: true,
  },
  {
    id: 24,
    name: "Kids Shorts Set",
    brand: "Zudio",
    category: "Kids",
    price: 599,
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400",
    rating: 4.0,
    inStock: true,
  },
  {
    id: 25,
    name: "Men's Sunglasses",
    brand: "Louis Vuitton",
    category: "Mens",
    price: 5999,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
    rating: 4.7,
    inStock: true,
  },
  {
    id: 26,
    name: "Women's Cardigan",
    brand: "Zudio",
    category: "Womens",
    price: 1399,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400",
    rating: 4.4,
    inStock: true,
  },
  {
    id: 27,
    name: "Kids Party Dress",
    brand: "Zara",
    category: "Kids",
    price: 1899,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400",
    rating: 4.5,
    inStock: false,
  },
  {
    id: 28,
    name: "Men's Gym Shorts",
    brand: "Zara",
    category: "Mens",
    price: 999,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400",
    rating: 4.3,
    inStock: true,
  },
  {
    id: 29,
    name: "Women's Watch",
    brand: "Louis Vuitton",
    category: "Womens",
    price: 11999,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
    rating: 4.9,
    inStock: true,
  },
  {
    id: 30,
    name: "Kids Swimming Trunks",
    brand: "Zudio",
    category: "Kids",
    price: 449,
    image: "https://images.unsplash.com/photo-1578322851-c1e08bf0c3e7?w=400",
    rating: 4.1,
    inStock: true,
  },
  {
    id: 31,
    name: "Men's Denim Jeans",
    brand: "Zara",
    category: "Mens",
    price: 2899,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
    rating: 4.4,
    inStock: true,
  },
  {
    id: 32,
    name: "Women's Skirt",
    brand: "Zudio",
    category: "Womens",
    price: 999,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400",
    rating: 4.2,
    inStock: true,
  },
  {
    id: 33,
    name: "Kids Hoodie",
    brand: "Zara",
    category: "Kids",
    price: 1799,
    image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=400",
    rating: 4.5,
    inStock: true,
  },
  {
    id: 34,
    name: "Men's Blazer",
    brand: "Louis Vuitton",
    category: "Mens",
    price: 13999,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400",
    rating: 4.8,
    inStock: true,
  },
  {
    id: 35,
    name: "Women's Blouse",
    brand: "Zara",
    category: "Womens",
    price: 1899,
    image: "https://images.unsplash.com/photo-1564257577154-75f67b3b2f43?w=400",
    rating: 4.3,
    inStock: true,
  }
  ]

  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredProducts = products.filter((item) => {
    const brandMatch = brand === "All" || item.brand === brand
    const categoryMatch = category === "All" || item.category === category

    let priceMatch = true;
    if (price === "below1000") priceMatch = item.price < 1000
    if (price === "1000to3000") priceMatch = item.price >= 1000 && item.price <= 3000

    return brandMatch && categoryMatch && priceMatch;
  })

   const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
   const startIndex = (currentPage - 1) * itemsPerPage
    const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
    )

  return (
     <div className="min-h-screen w-[80%] bg-gray-700 text-white px-20 py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Products</h1>
        <p className="text-gray-400">
          Browse and filter products ({filteredProducts.length} products)
        </p>
      </div>

      <div className="bg-[#0f172a] rounded-xl p-6 mb-10 shadow-lg">
        <h2 className="text-lg font-semibold mb-4">Filters</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <select
            onChange={(e) => {
              setBrand(e.target.value)
              setCurrentPage(1)
            }}
            className="bg-[#020617] border border-gray-700 rounded-md px-4 py-2"
          >
            <option value="All">All Brands</option>
            <option value="Zudio">Zudio</option>
            <option value="Zara">Zara</option>
            <option value="Louis Vuitton">Louis Vuitton</option>
          </select>

          <select
            onChange={(e) => {
              setCategory(e.target.value)
              setCurrentPage(1)
            }}
            className="bg-[#020617] border border-gray-700 rounded-md px-4 py-2"
          >
            <option value="All">All Categories</option>
            <option value="Mens">Mens</option>
            <option value="Womens">Womens</option>
            <option value="Kids">Kids</option>
          </select>

          <select
            onChange={(e) => {
              setPrice(e.target.value)
              setCurrentPage(1)
            }}
            className="bg-[#020617] border border-gray-700 rounded-md px-4 py-2"
          >
            <option value="All">All Prices</option>
            <option value="below1000">Below ₹1000</option>
            <option value="1000to3000">₹1000 - ₹3000</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {paginatedProducts.map((item) => (
          <div
            key={item.id}
            className="bg-[#020617] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform"
          >
            <img src={item.image} className="h-56 w-full object-cover" />

            <div className="p-5">
              <span className="text-xs bg-gray-700 px-2 py-1 rounded">
                {item.brand}
              </span>

              <h3 className="text-lg font-semibold mt-2">{item.name}</h3>
              <p className="text-gray-400 text-sm">{item.category}</p>

              <div className="flex items-center justify-between mt-3">
                <p className="text-xl font-bold">₹{item.price}</p>
                <p className="text-yellow-400 text-sm">⭐ {item.rating}</p>
              </div>

              <button className="mt-4 w-full bg-white text-black font-semibold py-2 rounded hover:bg-gray-200">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-3 mt-12">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className="px-4 py-2 bg-white text-black rounded disabled:opacity-40"
        >
          Prev
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === i + 1
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className="px-4 py-2 bg-white text-black rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  )
  
}

export default Products
