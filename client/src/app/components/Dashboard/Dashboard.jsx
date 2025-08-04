import React  from 'react'
import '@/app/output.css'


const Dashboard = () => {
  return (
    <div className="flex flex-col">
        <div className="flex-1">
          <main className="p-6 ">
            <h1 className="text-3xl font-semibold text-gray-800">Dashboard</h1>

            <div className="grid grid-cols-3 gap-6 mt-6">
              <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-bold">Total Onions</h2>
                <p className="text-2xl text-green-600">1,200 kg</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-bold">Total Potatoes</h2>
                <p className="text-2xl text-yellow-600">1,000 kg</p>
              </div>
              <div className="bg-white p-4 rounded shadow">
                <h2 className="text-lg font-bold">Orders This Week</h2>
                <p className="text-2xl text-blue-600">0</p>
              </div>
            </div>
          </main>
        </div>
    </div>
  )
}

export default Dashboard
