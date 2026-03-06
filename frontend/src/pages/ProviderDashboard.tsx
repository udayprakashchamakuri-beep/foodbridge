import React, { useState, useEffect } from 'react'
import axios from 'axios'

const ProviderDashboard = () => {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({
    name: '', description: '', quantity: '', unit: '',
    expirationDate: '', isPacked: false, location: ''
  })
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const token = localStorage.getItem('token')

  const fetchItems = async () => {
    const res = await axios.get('http://localhost:5000/api/items')
    setItems(res.data.filter((item: any) => item.providerId === user.id))
  }

  useEffect(() => { fetchItems() }, [])

  const handleAdd = async () => {
    try {
      await axios.post('http://localhost:5000/api/items', {
        ...form,
        quantity: parseFloat(form.quantity)
      }, { headers: { Authorization: `Bearer ${token}` } })
      fetchItems()
      setForm({ name: '', description: '', quantity: '', unit: '', expirationDate: '', isPacked: false, location: '' })
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (id: string) => {
    await axios.delete(`http://localhost:5000/api/items/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchItems()
  }

  return (
    <div className="min-h-screen bg-green-50 p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-2">Provider Dashboard 🏪</h1>
      <p className="text-gray-600 mb-8">Welcome, {user.name}!</p>

      {/* Add Item Form */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="text-xl font-bold text-green-700 mb-4">Add New Item</h2>
        <div className="grid grid-cols-2 gap-4">
          <input className="border rounded-lg p-3" placeholder="Item Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input className="border rounded-lg p-3" placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          <input className="border rounded-lg p-3" placeholder="Quantity" type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} />
          <input className="border rounded-lg p-3" placeholder="Unit (kg, pieces...)" value={form.unit} onChange={e => setForm({...form, unit: e.target.value})} />
          <input className="border rounded-lg p-3" placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
          <input className="border rounded-lg p-3" type="datetime-local" value={form.expirationDate} onChange={e => setForm({...form, expirationDate: e.target.value})} />
        </div>
        <div className="flex items-center mt-4 gap-2">
          <input type="checkbox" checked={form.isPacked} onChange={e => setForm({...form, isPacked: e.target.checked})} />
          <label className="text-gray-600">Packed item</label>
        </div>
        <button onClick={handleAdd} className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">
          Add Item
        </button>
      </div>

      {/* Items List */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold text-green-700 mb-4">Your Items</h2>
        {items.length === 0 ? (
          <p className="text-gray-500">No items yet. Add your first item above!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item: any) => (
              <div key={item.id} className="border rounded-lg p-4">
                <h3 className="font-bold text-green-700">{item.name}</h3>
                <p className="text-gray-600">{item.description}</p>
                <p className="text-sm text-gray-500">Quantity: {item.quantity} {item.unit}</p>
                <p className="text-sm text-gray-500">Location: {item.location}</p>
                <p className="text-sm text-gray-500">Expires: {new Date(item.expirationDate).toLocaleDateString()}</p>
                <button onClick={() => handleDelete(item.id)} className="mt-2 text-red-500 hover:underline text-sm">
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProviderDashboard