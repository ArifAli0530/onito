'use client'
import React, { useState } from 'react';

export default function OnionsPage() {
  const [qty1, setQty1] = useState(0);
  const [qty2, setQty2] = useState(0);
  const [qty3, setQty3] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-4xl font-bold text-center text-purple-700 mb-10">Buy Onions - Wholesale</h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <img src="/images/redOnion.jpg" alt="Red Onion" className="w-full h-48 object-cover rounded-xl" />
          <h2 className="text-xl font-semibold mt-4">Red Onion</h2>
          <p className="text-gray-600">₹40 per kg</p>
          <div className="flex items-center gap-4 mt-4">
            <input
              type="number"
              min="1"
              value={qty1}
              onChange={(e) => setQty1(e.target.value)}
              className="w-16 p-2 border rounded-md text-center"
            />
            <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
              Add {qty1} kg
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <img src="/images/whiteOnion.jpg" alt="White Onion" className="w-full h-48 object-cover rounded-xl" />
          <h2 className="text-xl font-semibold mt-4">White Onion</h2>
          <p className="text-gray-600">₹100 per kg</p>
          <div className="flex items-center gap-4 mt-4">
            <input
              type="number"
              min="1"
              value={qty2}
              onChange={(e) => setQty2(e.target.value)}
              className="w-16 p-2 border rounded-md text-center"
            />
            <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">
              Add {qty2} kg
            </button>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-2xl transition">
          <img src="/images/yellowOnion.jpg" alt="Sweet Onion" className="w-full h-48 object-cover rounded-xl" />
          <h2 className="text-xl font-semibold mt-4">Sweet Onion</h2>
          <p className="text-gray-600">₹60 per kg</p>
          <div className="flex items-center gap-4 mt-4">
            <input
              type="number"
              min="1"
              value={qty3}
              onChange={(e) => setQty3(e.target.value)}
              className="w-16 p-2 border rounded-md text-center"
            />
            <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700" >
              Add {qty3} kg
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
