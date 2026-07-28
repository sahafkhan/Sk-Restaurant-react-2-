import express from 'express'
import Cart from '../models/Cart.js'
import { calculateTotal } from '../utils/calculateTotal.js'

const router = express.Router()

router.get('/:sessionId', async (req, res, next) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      { $setOnInsert: { items: [], total: 0 } },
      { new: true, upsert: true },
    )

    res.json(cart)
  } catch (error) {
    next(error)
  }
})

router.put('/:sessionId', async (req, res, next) => {
  try {
    const items = req.body.items || []
    const cart = await Cart.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      {
        sessionId: req.params.sessionId,
        items,
        total: calculateTotal(items),
      },
      { new: true, upsert: true, runValidators: true },
    )

    res.json(cart)
  } catch (error) {
    next(error)
  }
})

router.delete('/:sessionId', async (req, res, next) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      { items: [], total: 0 },
      { new: true, upsert: true },
    )

    res.json(cart)
  } catch (error) {
    next(error)
  }
})

export default router
