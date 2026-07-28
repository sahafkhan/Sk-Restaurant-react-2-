# SK Restaurant React + MongoDB Backend

Restaurant web application with a React/Vite frontend and a Node.js, Express, and MongoDB backend.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and add your MongoDB Atlas connection string:

```bash
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/sk-restaurant
MONGO_DB_NAME=sk-restaurant
PORT=5001
CLIENT_URL=http://localhost:5173
```

3. Seed the MongoDB menu collection:

```bash
npm run seed
```

4. Start the backend:

```bash
npm run server:dev
```

5. In another terminal, start the React frontend:

```bash
npm run dev
```

## API Routes

```txt
GET    /api/menu
POST   /api/menu
PUT    /api/menu/:id
DELETE /api/menu/:id

GET    /api/cart/:sessionId
PUT    /api/cart/:sessionId
DELETE /api/cart/:sessionId

GET    /api/orders
POST   /api/orders
PUT    /api/orders/:id
DELETE /api/orders/:id
```

## Demo Checklist

Show the React app beside MongoDB Atlas:

- Load menu items from the `menuitems` collection.
- Add, increase, decrease, remove, and clear cart items to show `carts` updates.
- Place an order to show a new document in `orders`.
- Use the menu API routes to create, update, and delete a menu item for CRUD proof.
