import { useRouter } from 'next/navigation';
import React from 'react'

const Inventory = () => {
    const products =[{
    id: 1,
    name: "Fresh Red Onions",
    image: "/images/onion.jpg",
    prices: { "5kg": 120, "25kg": 550, "50kg": 1000 },
    stock: 80,
    color: "text-purple-600",
    route:'../pages/InventoryPage/OnionPage/',
  },
  {
    id: 2,
    name: "Premium Potatoes",
    image: "/images/potato.jpg",
    prices: { "5kg": 100, "25kg": 480, "50kg": 900 },
    stock: 120,
    color: "text-yellow-600",
    route:'../pages/InventoryPage/PotatoPage/',
  },
];
const Router = useRouter();

 const handleClick = (route) => {
    Router.push(route);
  }
  return (
      <section className="min-h-screen bg-[#f8fafc] py-12 px-4 md:px-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">
         Product Listings
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-xl rounded-2xl overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-2xl duration-300"
          >
            {/* Image */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover"
            />

            {/* Info */}
            <div className="p-6">
              <h2 className={`text-2xl font-bold mb-2 ${product.color}`}>
                {product.name}
              </h2>

            

              {/* Button */}
              <button 
                onClick={() => {
                handleClick(product.route);
              }}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-2 rounded-lg hover:from-purple-700 hover:to-purple-800 transition">
                Check Item
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Inventory

