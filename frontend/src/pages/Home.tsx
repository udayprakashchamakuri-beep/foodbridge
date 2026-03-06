import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen bg-green-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-700">🌿 FoodBridge</h1>
        <div className="flex gap-4">
          <Link to="/login" className="text-green-700 font-semibold hover:underline">Login</Link>
          <Link to="/register" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">Register</Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center text-center py-20 px-4">
        <h2 className="text-5xl font-bold text-green-800 mb-4">Reduce Food Waste 🌍</h2>
        <p className="text-xl text-gray-600 max-w-2xl mb-8">
          Connecting food providers with NGOs and consumers to make sure good food never goes to waste.
        </p>
        <div className="flex gap-4">
          <Link to="/register" className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition">
            Get Started
          </Link>
          <Link to="/login" className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-50 transition">
            Login
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-16 py-12">
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <div className="text-4xl mb-4">🏪</div>
          <h3 className="text-xl font-bold text-green-700 mb-2">Food Providers</h3>
          <p className="text-gray-600">Restaurants and stores can list surplus food for donation or sale.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <div className="text-4xl mb-4">🤝</div>
          <h3 className="text-xl font-bold text-green-700 mb-2">NGOs</h3>
          <p className="text-gray-600">NGOs can browse and claim food donations for their communities.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <div className="text-4xl mb-4">🛒</div>
          <h3 className="text-xl font-bold text-green-700 mb-2">Consumers</h3>
          <p className="text-gray-600">Consumers can browse and purchase discounted surplus food.</p>
        </div>
      </div>
    </div>
  )
}

export default Home