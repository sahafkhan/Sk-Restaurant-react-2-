import dotenv from 'dotenv'
import { connectDB } from '../config/db.js'
import MenuItem from '../models/MenuItem.js'

dotenv.config()

const menuItems = [
  {
    name: 'Beef Wellington',
    price: 42,
    image: '/images/beef-wellington.jpg',
    alt: 'Beef Wellington',
    description: 'Tender beef wrapped in mushroom duxelles and golden pastry.',
  },
  {
    name: 'Wagyu Ribeye',
    price: 68,
    image: '/images/steak.jpg',
    alt: 'Wagyu Ribeye steak',
    description: 'Rich, marbled steak seared perfectly and finished with herb butter.',
  },
  {
    name: 'Lobster Thermidor',
    price: 48,
    image: '/images/lobster.jpg',
    alt: 'Lobster Thermidor',
    description: 'Fresh lobster baked with a creamy, elegant sauce.',
  },
  {
    name: 'Seared Scallops',
    price: 34,
    image: '/images/scallops.jpg',
    alt: 'Seared scallops',
    description: 'Golden scallops served with citrus butter and microgreens.',
  },
  {
    name: 'Herb-Crusted Rack of Lamb',
    price: 39,
    image: '/images/lamb.jpg',
    alt: 'Rack of lamb',
    description: 'Juicy lamb with rosemary crust and red wine reduction.',
  },
  {
    name: 'Truffle Risotto',
    price: 28,
    image: '/images/risotto.jpg',
    alt: 'Truffle risotto',
    description: 'Creamy arborio rice with parmesan and black truffle aroma.',
  },
  {
    name: 'Pan-Seared Salmon',
    price: 32,
    image: '/images/salmon.jpg',
    alt: 'Pan-seared salmon',
    description: 'Crispy salmon with lemon beurre blanc and seasonal vegetables.',
  },
  {
    name: 'Creme Brulee',
    price: 13,
    image: '/images/dessert.jpg',
    alt: 'Creme brulee dessert',
    description: 'Classic vanilla custard with a crisp caramelized sugar top.',
  },
]

async function seedMenu() {
  await connectDB()
  await MenuItem.deleteMany({})
  await MenuItem.insertMany(menuItems)
  console.log('Menu collection seeded.')
  process.exit(0)
}

seedMenu().catch((error) => {
  console.error(error)
  process.exit(1)
})
