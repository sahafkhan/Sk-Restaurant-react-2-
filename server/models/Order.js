import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema(
  {
    menuItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MenuItem',
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false },
)

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      default: 'Guest',
      trim: true,
    },
    customerEmail: {
      type: String,
      trim: true,
    },
    items: {
      type: [orderItemSchema],
      validate: {
        validator(items) {
          return items.length > 0
        },
        message: 'Order must include at least one item.',
      },
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['received', 'preparing', 'completed', 'cancelled'],
      default: 'received',
    },
  },
  { timestamps: true },
)

export default mongoose.model('Order', orderSchema)
