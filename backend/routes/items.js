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

// Get all items
router.get('/', async (req, res) => {
  try {
    const items = await prisma.item.findMany({
      include: { provider: { select: { name: true, email: true } } }
    })
    res.json(items)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Get single item
router.get('/:id', async (req, res) => {
  try {
    const item = await prisma.item.findUnique({
      where: { id: req.params.id },
      include: { provider: { select: { name: true, email: true } } }
    })
    if (!item) return res.status(404).json({ error: 'Item not found' })
    res.json(item)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Create item (providers only)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'provider')
      return res.status(403).json({ error: 'Only providers can add items' })

    const { name, description, quantity, unit, expirationDate, isPacked, location, availableFrom, imageUrl } = req.body
    const item = await prisma.item.create({
      data: {
        providerId: req.user.userId,
        name, description, quantity, unit,
        expirationDate: new Date(expirationDate),
        isPacked, location,
        availableFrom: availableFrom ? new Date(availableFrom) : null,
        imageUrl
      }
    })
    res.json(item)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Update item
router.put('/:id', auth, async (req, res) => {
  try {
    const item = await prisma.item.update({
      where: { id: req.params.id },
      data: req.body
    })
    res.json(item)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Delete item
router.delete('/:id', auth, async (req, res) => {
  try {
    await prisma.item.delete({ where: { id: req.params.id } })
    res.json({ message: 'Item deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router