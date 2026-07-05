import { useEffect, useMemo, useState } from 'react'
import './App.css'

const heroSlides = [
  '/images/hero.jpg',
  '/images/interior2.jpg',
  '/images/interior3.jpg',
]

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
    name: 'Crème Brûlée',
    price: 13,
    image: '/images/dessert.jpg',
    alt: 'Crème brûlée dessert',
    description: 'Classic vanilla custard with a crisp caramelized sugar top.',
  },
]

const gallerySlides = [
  { image: '/images/beef-wellington.jpg', alt: 'Beef Wellington' },
  { image: '/images/steak.jpg', alt: 'Fine dining steak' },
  { image: '/images/lobster.jpg', alt: 'Lobster dish' },
  { image: '/images/scallops.jpg', alt: 'Seared scallops' },
  { image: '/images/interior.jpg', alt: 'Luxury restaurant interior' },
  { image: '/images/dessert.jpg', alt: 'Fine dining dessert' },
]

const navLinks = ['Home', 'Menu', 'Gallery', 'About', 'Contact']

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
      <img src={item.image} className="card-img-top" alt={item.alt} />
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

function Cart({ cart, onIncrease, onDecrease, onRemove, onClear }) {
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
            <div className="cart-item" key={item.name}>
              <div className="cart-item-top">
                <strong>{item.name}</strong>
                <span>${item.price * item.quantity}</span>
              </div>
              <div className="cart-controls">
                <button className="qty-btn" type="button" onClick={() => onDecrease(item.name)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button className="qty-btn" type="button" onClick={() => onIncrease(item.name)}>
                  +
                </button>
                <button className="remove-btn" type="button" onClick={() => onRemove(item.name)}>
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
    </aside>
  )
}

function MenuSection() {
  const [cart, setCart] = useState([])

  const addToCart = (item) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((cartItem) => cartItem.name === item.name)

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        )
      }

      return [...currentCart, { name: item.name, price: item.price, quantity: 1 }]
    })
  }

  const increaseQuantity = (name) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.name === name ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    )
  }

  const decreaseQuantity = (name) => {
    setCart((currentCart) =>
      currentCart
        .map((item) => (item.name === name ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeItem = (name) => {
    setCart((currentCart) => currentCart.filter((item) => item.name !== name))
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
              {menuItems.map((item) => (
                <div className="col-md-6" key={item.name}>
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
              onClear={() => setCart([])}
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
