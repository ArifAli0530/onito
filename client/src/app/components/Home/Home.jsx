
import React from 'react'
import '@/app/output.css'
import { useRouter } from 'next/navigation';

const Home = () => {
  const router= useRouter();

  function contBtn() {
    router.push("/pages/ContactPage/");
  }
  function invBtn(){
    router.push("/pages/InventoryPage/");
  }

  return (
    
      <div className="text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-100 to-orange-100 p-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-yellow-700 mb-4">
          Welcome to Onion & Potato Wholesale Hub
        </h1>
        <p className="text-xl text-gray-600">
          Fresh & Bulk Supply for Retailers, Hotels & Distributors
        </p>
        <button
         className="mt-6 px-6 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-full shadow-lg"
         onClick={contBtn}>
          Contact Us
        </button>
      </section>

      {/* Categories Section */}
    <section className="py-16 bg-white">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-4">
    {/* Onion */}
    <div className="relative group shadow-lg rounded-lg overflow-hidden">
      <img src="/images/onion.jpg" alt="Onions" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
      {/* Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-end opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 transition-all duration-500">
        <button className="mb-6 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition" onClick={invBtn}>Check Item</button>
      </div>
      <div className="p-6 bg-white">
        <h2 className="text-2xl font-bold mb-2 text-purple-700">Fresh Onions</h2>
        <p className="text-gray-600">Bulk supply of red and white onions from top farms across the region.</p>
      </div>
    </div>

    {/* Potato */}
    <div className="relative group shadow-lg rounded-lg overflow-hidden">
      <img src="/images/potato.jpg" alt="Potatoes" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
      {/* Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-end opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 transition-all duration-500">
        <button className="mb-6 bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition" onClick={invBtn}>Check Item</button>
      </div>
      <div className="p-6 bg-white">
        <h2 className="text-2xl font-bold mb-2 text-yellow-700">Farm Potatoes</h2>
        <p className="text-gray-600">Premium grade potatoes available at wholesale prices with doorstep delivery.</p>
      </div>
    </div>
  </div>
</section>

      {/* About Section */}
      <section className="bg-gray-100 py-14 px-6 text-center">
        <h3 className="text-3xl font-semibold text-gray-800 mb-4">About Our Service</h3>
        <p className="text-gray-600 max-w-3xl mx-auto">
          With 10+ years of experience in agricultural trading, we ensure timely delivery, competitive pricing, and top quality produce directly from farms. Trusted by over 100 retailers and distributors across India.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-yellow-700 text-white py-6 text-center">
        <p>&copy; 2025 Onion Potato Wholesale | All rights reserved.</p>
      </footer>
    </div>
    
  )
}

export default Home
