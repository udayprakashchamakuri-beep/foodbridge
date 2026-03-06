import React, { useState, useEffect } from 'react'
import axios from 'axios'

const ConsumerDashboard = () => {
  const [items, setItems] = useState([])
  const [cart, setCart] = useState([])
  const [quantity, setQuantity] = useState('')
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const fetchItems = async () => {
    const res = await axios.get('http://localhost:5000/api/items')
    setItems(res.data)
  }

  const fetchCart = async () => {
    const res = await axios.get('http://localhost:5000/api/cart', {
      headers: { Authorization: `Bearer ${token}` }
    })
    setCart(res.data)
  }

  useEffect(() => {
    fetchItems()
    fetchCart()
  }, [])

  const handleAddToCart = async (itemId: string) => {
    try {
      await axios.post('http://localhost:5000/api/cart',
        { itemId, quantity: parseFloat(quantity) },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      alert('Added to cart!')
      fetchCart()
    } catch (err) {
      alert('Failed to add to cart')
    }
  }

  const handleRemoveFromCart = async (id: string) => {
    await axios.delete(`http://localhost:5000/api/cart/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchCart()
  }

  return (
    <div className="min-h-screen bg-green-50 p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-2">Consumer Dashboard 🛒</h1>
      <p className="text-gray-600 mb-8">Welcome, {user.name}!</p>

      {/* Available Items */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-bold text-green-700 mb-4">Available Food Items</h2>
        {items.length === 0 ? (
          <p className="text-gray-500">No items available right now.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.map((item: any) => (
              <div key={item.id} className="border rounded-lg p-4">
                <h3 className="font-bold text-green-700">{item.name}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
                <p className="text-sm text-gray-500">Quantity: {item.quantity} {item.unit}</p>
                <p className="text-sm text-gray-500">Location: {item.location}</p>
                <p className="text-sm text-gray-500">Expires: {new Date(item.expirationDate).toLocaleDateString()}</p>
                <div className="flex gap-2 mt-3">
                  <input
                    className="border rounded p-1 w-20 text-sm"
                    placeholder="Qty"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                  />
                  <button
                    onClick={() => handleAddToCart(item.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cart */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold text-green-700 mb-4">My Cart 🛒</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cart.map((cartItem: any) => (
              <div key={cartItem.id} className="border rounded-lg p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-green-700">{cartItem.item?.name}</h3>
                  <p className="text-sm text-gray-500">Quantity: {cartItem.quantity}</p>
                </div>
                <button
                  onClick={() => handleRemoveFromCart(cartItem.id)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ConsumerDashboard