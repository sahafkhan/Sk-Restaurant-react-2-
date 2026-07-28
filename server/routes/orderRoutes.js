import express from 'express'
import Cart from '../models/Cart.js'
import Order from '../models/Order.js'
import { calculateTotal } from '../utils/calculateTotal.js'

const router = express.Router()

router.get('/', async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const items = req.body.items || []
    const order = await Order.create({
      customerName: req.body.customerName || 'Guest',
      customerEmail: req.body.customerEmail || '',
      items,
      total: calculateTotal(items),
    })

    if (req.body.sessionId) {
      await Cart.findOneAndUpdate(
        { sessionId: req.body.sessionId },
        { items: [], total: 0 },
        { upsert: true },
      )
    }

    res.status(201).json(order)
  } catch (error) {
    next(error)
  }
})

router.put('/:id', async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' })
    }

    res.json(order)
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id)

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' })
    }

    res.json({ message: 'Order deleted.' })
  } catch (error) {
    next(error)
  }
})

export default router
