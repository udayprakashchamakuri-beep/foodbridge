import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ProviderDashboard from './pages/ProviderDashboard'
import NGODashboard from './pages/NGODashboard'
import ConsumerDashboard from './pages/ConsumerDashboard'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/provider" element={<ProviderDashboard />} />
        <Route path="/ngo" element={<NGODashboard />} />
        <Route path="/consumer" element={<ConsumerDashboard />} />
      </Routes>
    </Router>
  )
}

export default App