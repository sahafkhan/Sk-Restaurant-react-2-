import { useEffect, useMemo, useState } from 'react'
import './App.css'

const heroSlides = [
  '/images/hero.jpg',
  '/images/interior2.jpg',
  '/images/interior3.jpg',
]

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

const gallerySlides = [
  { image: '/images/beef-wellington.jpg', alt: 'Beef Wellington' },
  { image: '/images/steak.jpg', alt: 'Fine dining steak' },
  { image: '/images/lobster.jpg', alt: 'Lobster dish' },
  { image: '/images/scallops.jpg', alt: 'Seared scallops' },
  { image: '/images/interior.jpg', alt: 'Luxury restaurant interior' },
  { image: '/images/dessert.jpg', alt: 'Fine dining dessert' },
]

const navLinks = ['Home', 'Menu', 'Gallery', 'About', 'Contact']

function getCartSessionId() {
  const existingSessionId = window.localStorage.getItem('skRestaurantCartId')

  if (existingSessionId) {
    return existingSessionId
  }

  const newSessionId =
    window.crypto?.randomUUID?.() || `cart-${Date.now()}-${Math.random().toString(16).slice(2)}`
  window.localStorage.setItem('skRestaurantCartId', newSessionId)
  return newSessionId
}

function getItemKey(item) {
  return item.menuItem || item._id || item.name
}

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg restaurant-navbar">
        <div className="container">
          <a className="navbar-brand restaurant-logo" href="#home" onClick={() => setIsOpen(false)}>
            SK<span>Restaurant</span>
          </a>

          <button
            className="navbar-toggler restaurant-toggler"
            type="button"
            aria-controls="restaurantNav"
            aria-expanded={isOpen}
            aria-label="Open menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="restaurantNav">
            <ul className="navbar-nav ms-auto restaurant-nav-links">
              {navLinks.map((link) => (
                <li className="nav-item" key={link}>
                  <a
                    className="nav-link"
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero-section" id="home">
      {heroSlides.map((slide, index) => (
        <div
          className={`hero-slide ${activeSlide === index ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide})` }}
          key={slide}
        ></div>
      ))}
      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <p className="eyebrow">Luxury Fine Dining</p>
        <h1>SK Restaurant</h1>
        <p>
          Famous-style signature dishes, premium steak, fresh lobster, and elegant desserts crafted
          for an unforgettable night.
        </p>
        <div className="hero-buttons">
          <a href="#menu" className="btn restaurant-btn primary">
            View Menu
          </a>
          <a href="#contact" className="btn restaurant-btn secondary">
            Reserve a Table
          </a>
        </div>
      </div>

      <div className="hero-dots" aria-label="Hero gallery controls">
        {heroSlides.map((slide, index) => (
          <button
            className={`hero-dot ${activeSlide === index ? 'active' : ''}`}
            type="button"
            aria-label={`Show hero image ${index + 1}`}
            onClick={() => setActiveSlide(index)}
            key={slide}
          ></button>
        ))}
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children}
    </div>
  )
}

function MenuCard({ item, onAdd }) {
  return (
    <article className="card menu-card h-100">
      <img src={item.image} className="card-img-top" alt={item.alt || item.name} />
      <div className="card-body d-flex flex-column">
        <h3 className="card-title">{item.name}</h3>
        <p className="card-text">{item.description}</p>
        <div className="card-bottom mt-auto">
          <span>${item.price}</span>
          <button className="add-btn" type="button" onClick={() => onAdd(item)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

function Cart({ cart, onIncrease, onDecrease, onRemove, onClear, onCheckout, isSubmitting, message }) {
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  )

  return (
    <aside className="cart">
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={getItemKey(item)}>
              <div className="cart-item-top">
                <strong>{item.name}</strong>
                <span>${item.price * item.quantity}</span>
              </div>
              <div className="cart-controls">
                <button className="qty-btn" type="button" onClick={() => onDecrease(getItemKey(item))}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button className="qty-btn" type="button" onClick={() => onIncrease(getItemKey(item))}>
                  +
                </button>
                <button className="remove-btn" type="button" onClick={() => onRemove(getItemKey(item))}>
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="cart-total">
        <span>Total:</span>
        <strong>${total}</strong>
      </div>
      <button className="clear-btn" type="button" onClick={onClear}>
        Clear Cart
      </button>
      <button
        className="checkout-btn"
        type="button"
        onClick={onCheckout}
        disabled={cart.length === 0 || isSubmitting}
      >
        {isSubmitting ? 'Placing Order...' : 'Place Order'}
      </button>
      {message && <p className="cart-message">{message}</p>}
    </aside>
  )
}

function MenuSection() {
  const [menuItems, setMenuItems] = useState([])
  const [cart, setCart] = useState([])
  const [cartSessionId] = useState(getCartSessionId)
  const [isLoadingMenu, setIsLoadingMenu] = useState(true)
  const [menuError, setMenuError] = useState('')
  const [cartMessage, setCartMessage] = useState('')
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false)

  useEffect(() => {
    async function loadMenu() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/menu`)

        if (!response.ok) {
          throw new Error('Menu request failed.')
        }

        const data = await response.json()
        setMenuItems(data)
      } catch {
        setMenuError('Menu is unavailable. Please check that the backend server is running.')
      } finally {
        setIsLoadingMenu(false)
      }
    }

    loadMenu()
  }, [])

  useEffect(() => {
    async function loadCart() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/cart/${cartSessionId}`)

        if (!response.ok) {
          throw new Error('Cart request failed.')
        }

        const data = await response.json()
        setCart(data.items || [])
      } catch {
        setCartMessage('Cart updates will save after the backend is connected.')
      }
    }

    loadCart()
  }, [cartSessionId])

  const persistCart = async (nextCart) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/cart/${cartSessionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items: nextCart }),
      })

      if (!response.ok) {
        throw new Error('Cart update failed.')
      }
    } catch {
      setCartMessage('Cart update could not be saved yet.')
    }
  }

  const updateCart = (nextCart) => {
    setCart(nextCart)
    setCartMessage('')
    persistCart(nextCart)
  }

  const addToCart = (item) => {
    const existingItem = cart.find((cartItem) => getItemKey(cartItem) === item._id)
    const nextCart = existingItem
      ? cart.map((cartItem) =>
          getItemKey(cartItem) === item._id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        )
      : [...cart, { menuItem: item._id, name: item.name, price: item.price, quantity: 1 }]

    updateCart(nextCart)
  }

  const increaseQuantity = (key) => {
    const nextCart = cart.map((item) =>
      getItemKey(item) === key ? { ...item, quantity: item.quantity + 1 } : item,
    )

    updateCart(nextCart)
  }

  const decreaseQuantity = (key) => {
    const nextCart = cart
      .map((item) => (getItemKey(item) === key ? { ...item, quantity: item.quantity - 1 } : item))
      .filter((item) => item.quantity > 0)

    updateCart(nextCart)
  }

  const removeItem = (key) => {
    updateCart(cart.filter((item) => getItemKey(item) !== key))
  }

  const clearCart = async () => {
    setCart([])
    setCartMessage('')

    try {
      await fetch(`${API_BASE_URL}/api/cart/${cartSessionId}`, {
        method: 'DELETE',
      })
    } catch {
      setCartMessage('Cart could not be cleared in the database yet.')
    }
  }

  const placeOrder = async () => {
    if (cart.length === 0) {
      return
    }

    setIsSubmittingOrder(true)
    setCartMessage('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName: 'Guest',
          items: cart,
          sessionId: cartSessionId,
        }),
      })

      if (!response.ok) {
        throw new Error('Order request failed.')
      }

      setCart([])
      setCartMessage('Order placed and saved to MongoDB.')
    } catch {
      setCartMessage('Order could not be placed. Please check the backend server.')
    } finally {
      setIsSubmittingOrder(false)
    }
  }

  return (
    <section className="restaurant-section menu-section" id="menu">
      <div className="container">
        <SectionHeading eyebrow="Our Menu" title="Signature Dishes">
          <p>Click any item to add it to your cart.</p>
        </SectionHeading>

        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            <div className="row g-4">
              {isLoadingMenu && <p className="menu-status">Loading menu from MongoDB...</p>}
              {menuError && <p className="menu-status error">{menuError}</p>}
              {!isLoadingMenu &&
                !menuError &&
                menuItems.map((item) => (
                  <div className="col-md-6" key={item._id}>
                    <MenuCard item={item} onAdd={addToCart} />
                  </div>
                ))}
            </div>
          </div>
          <div className="col-lg-4">
            <Cart
              cart={cart}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeItem}
              onClear={clearCart}
              onCheckout={placeOrder}
              isSubmitting={isSubmittingOrder}
              message={cartMessage}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function GallerySection() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % gallerySlides.length)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [])

  const showNext = () => setActiveSlide((current) => (current + 1) % gallerySlides.length)
  const showPrev = () =>
    setActiveSlide((current) => (current - 1 + gallerySlides.length) % gallerySlides.length)

  return (
    <section className="restaurant-section gallery-section" id="gallery">
      <div className="container">
        <SectionHeading eyebrow="Gallery" title="A Taste of SK" />

        <div className="slider">
          <button className="slider-btn prev" type="button" aria-label="Previous slide" onClick={showPrev}>
            &#10094;
          </button>
          {gallerySlides.map((slide, index) => (
            <div className={`slide ${activeSlide === index ? 'active' : ''}`} key={slide.image}>
              <img src={slide.image} alt={slide.alt} />
            </div>
          ))}
          <button className="slider-btn next" type="button" aria-label="Next slide" onClick={showNext}>
            &#10095;
          </button>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="restaurant-section about-section" id="about">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <div className="about-image">
              <img src="/images/interior.jpg" alt="SK Restaurant interior" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="about-text">
              <p className="eyebrow">Our Story</p>
              <h2>Fine Dining with a Modern Touch</h2>
              <p>
                SK Restaurant was created for guests who love elegant food, warm service, and
                unforgettable flavors. Our kitchen combines classic fine-dining dishes with a
                modern presentation, from perfectly cooked steak to fresh lobster, scallops, lamb,
                risotto, and signature desserts.
              </p>
              <p>
                Every plate is prepared with care, using quality ingredients and bold flavors.
                Whether guests come for a celebration, a date night, or a special dinner, SK
                Restaurant delivers a luxury dining experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const handleSubmit = (event) => {
    event.preventDefault()
    window.alert('Thank you! Your message has been received.')
    event.currentTarget.reset()
  }

  return (
    <section className="restaurant-section contact-section" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Reserve or Ask a Question" />

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="map">
              <iframe
                title="SK Restaurant map"
                src="https://www.google.com/maps?q=Trump%20Tower%2C%20725%205th%20Ave%2C%20New%20York%2C%20NY%2010022&output=embed"
                loading="lazy"
              ></iframe>
            </div>
          </div>
          <div className="col-lg-6">
            <form className="contact-form" onSubmit={handleSubmit}>
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input className="form-control" type="text" id="name" placeholder="Your name" required />

              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input className="form-control" type="email" id="email" placeholder="Your email" required />

              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                className="form-control"
                id="message"
                rows="5"
                placeholder="Write your message"
                required
              ></textarea>

              <button type="submit" className="btn restaurant-btn primary mt-2">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <h3>SK Restaurant</h3>
            <p>Luxury fine dining with signature dishes and unforgettable flavor.</p>
          </div>
          <div className="col-lg-4">
            <h4>Business Hours</h4>
            <p>Mon - Thu: 5 PM - 10 PM</p>
            <p>Fri - Sat: 5 PM - 12 AM</p>
            <p>Sun: 4 PM - 9 PM</p>
          </div>
          <div className="col-lg-3">
            <h4>Follow Us</h4>
            <a href="#home">Instagram</a>
            <a href="#home">Facebook</a>
            <a href="#home">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <GallerySection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
