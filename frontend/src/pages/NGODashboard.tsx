import React, { useState, useEffect } from 'react'
import axios from 'axios'

const NGODashboard = () => {
  const [items, setItems] = useState([])
  const [requests, setRequests] = useState([])
  const [quantity, setQuantity] = useState('')
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const fetchItems = async () => {
    const res = await axios.get('http://localhost:5000/api/items')
    setItems(res.data)
  }

  const fetchRequests = async () => {
    const res = await axios.get('http://localhost:5000/api/requests', {
      headers: { Authorization: `Bearer ${token}` }
    })
    setRequests(res.data)
  }

  useEffect(() => {
    fetchItems()
    fetchRequests()
  }, [])

  const handleRequest = async (itemId: string) => {
    try {
      await axios.post('http://localhost:5000/api/requests',
        { itemId, quantity: parseFloat(quantity) },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      alert('Request sent successfully!')
      fetchRequests()
    } catch (err) {
      alert('Failed to send request')
    }
  }

  return (
    <div className="min-h-screen bg-green-50 p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-2">NGO Dashboard 🤝</h1>
      <p className="text-gray-600 mb-8">Welcome, {user.name}!</p>

      {/* Available Items */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-bold text-green-700 mb-4">Available Food Items</h2>
        {items.length === 0 ? (
          <p className="text-gray-500">No items available right now.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item: any) => (
              <div key={item.id} className="border rounded-lg p-4">
                <h3 className="font-bold text-green-700">{item.name}</h3>
                <p className="text-gray-600">{item.description}</p>
                <p className="text-sm text-gray-500">Quantity: {item.quantity} {item.unit}</p>
                <p className="text-sm text-gray-500">Location: {item.location}</p>
                <p className="text-sm text-gray-500">Expires: {new Date(item.expirationDate).toLocaleDateString()}</p>
                <p className="text-sm text-gray-500">Provider: {item.provider?.name}</p>
                <div className="flex gap-2 mt-2">
                  <input
                    className="border rounded p-1 w-24 text-sm"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                  />
                  <button
                    onClick={() => handleRequest(item.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                  >
                    Request
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* My Requests */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold text-green-700 mb-4">My Requests</h2>
        {requests.length === 0 ? (
          <p className="text-gray-500">No requests yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {requests.map((req: any) => (
              <div key={req.id} className="border rounded-lg p-4">
                <h3 className="font-bold text-green-700">{req.item?.name}</h3>
                <p className="text-sm text-gray-500">Quantity: {req.quantity}</p>
                <p className="text-sm mt-1">
                  Status: <span className={`font-semibold ${req.status === 'approved' ? 'text-green-600' : req.status === 'pending' ? 'text-yellow-600' : 'text-red-600'}`}>
                    {req.status}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default NGODashboard