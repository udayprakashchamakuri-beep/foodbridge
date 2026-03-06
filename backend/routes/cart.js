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

// Get cart items for consumer
router.get('/', auth, async (req, res) => {
  try {
    const cartItems = await prisma.cartItem.findMany({
      where: { consumerId: req.user.userId },
      include: { item: true }
    })
    res.json(cartItems)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Add item to cart
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'consumer')
      return res.status(403).json({ error: 'Only consumers can add to cart' })

    const { itemId, quantity } = req.body
    const cartItem = await prisma.cartItem.create({
      data: {
        consumerId: req.user.userId,
        itemId,
        quantity
      }
    })
    res.json(cartItem)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Remove item from cart
router.delete('/:id', auth, async (req, res) => {
  try {
    await prisma.cartItem.delete({ where: { id: req.params.id } })
    res.json({ message: 'Item removed from cart' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router