const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const prisma = require('../prisma')

// Middleware to verify token
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'No token' })
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'secret123')
    next()
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
}

// Get all requests for an NGO
router.get('/', auth, async (req, res) => {
  try {
    const requests = await prisma.request.findMany({
      where: { ngoId: req.user.userId },
      include: { item: true }
    })
    res.json(requests)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Create a request (NGO only)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'ngo')
      return res.status(403).json({ error: 'Only NGOs can make requests' })

    const { itemId, quantity } = req.body
    const request = await prisma.request.create({
      data: {
        itemId,
        ngoId: req.user.userId,
        quantity
      }
    })
    res.json(request)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Update request status (provider only)
router.put('/:id', auth, async (req, res) => {
  try {
    const { status } = req.body
    const request = await prisma.request.update({
      where: { id: req.params.id },
      data: { status }
    })
    res.json(request)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router