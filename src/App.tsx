import { useMemo, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react'
import { collections, products, type Product } from './products'

const logoPath = `${import.meta.env.BASE_URL}backroad-braap-logo.png`
const transparentLogoPath = `${import.meta.env.BASE_URL}backroad-braap-logo-transparent.png`

type CartLine = {
  product: Product
  quantity: number
}

const money = (amount: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)

function App() {
  const [cart, setCart] = useState<CartLine[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All gear')
  const carouselRef = useRef<HTMLDivElement>(null)

  const cartCount = cart.reduce((total, line) => total + line.quantity, 0)
  const subtotal = cart.reduce((total, line) => total + line.product.price * line.quantity, 0)
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 7
  const visibleProducts = useMemo(
    () =>
      activeFilter === 'All gear'
        ? products
        : products.filter((product) => product.category === activeFilter),
    [activeFilter],
  )

  const addToCart = (product: Product) => {
    setOrderPlaced(false)
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id)
      if (existing) {
        return current.map((line) =>
          line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
        )
      }
      return [...current, { product, quantity: 1 }]
    })
  }

  const changeQuantity = (productId: number, change: number) => {
    setCart((current) =>
      current
        .map((line) =>
          line.product.id === productId
            ? { ...line, quantity: line.quantity + change }
            : line,
        )
        .filter((line) => line.quantity > 0),
    )
  }

  const scrollCollections = (direction: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: direction * 360, behavior: 'smooth' })
  }

  const openCart = () => {
    setOrderPlaced(false)
    setCartOpen(true)
  }

  const submitNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <div className="storefront">
      <div className="announcement">
        <span>FREE SHIPPING ON ORDERS OVER $100</span>
        <span className="announcement-divider">✳</span>
        <span>BUILT FOR THE BACKROADS</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Backroad Braap home">
          <img src={logoPath} alt="" className="brand-logo" />
          <span className="brand-copy">
            <strong>BACKROAD</strong>
            <b>BRAAP</b>
            <small>FOR FAMILIES WHO'D RATHER BE RIDING</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#shop">Shop all</a>
          <a href="#collections">Collections</a>
          <a href="#story">Our story</a>
        </nav>

        <button className="cart-button" onClick={openCart} aria-label={`Open cart, ${cartCount} items`}>
          <ShoppingBag size={19} strokeWidth={1.8} />
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span /> ATVS · DIRT BIKES · SNOWMOBILES</div>
            <img className="hero-logo" src={transparentLogoPath} alt="Backroad Braap — for families who'd rather be riding" />
            <h1>For families<br /><em>who'd rather<br />be riding</em></h1>
            <p>
              Sweatshirts and pint glasses for dusty ATV trails, dirt bike days, snowmobile mornings, and the people you ride with.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#shop">
                Shop the collection <ArrowUpRight size={17} />
              </a>
              <a className="text-link hero-story-link" href="#story">
                Meet Backroad Braap <ArrowRight size={15} />
              </a>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon"><ArrowDown size={16} /></span>
              <span>GOOD TIMES DON'T NEED A GPS</span>
            </div>
          </div>
        </section>

        <section className="benefit-strip" aria-label="Store benefits">
          <div><Truck size={19} /><span>Free shipping over $100</span></div>
          <div><ShieldCheck size={19} /><span>Good gear. No fuss.</span></div>
          <div><CreditCard size={19} /><span>Secure card checkout</span></div>
          <div><span className="benefit-star">✳</span><span>Family-owned spirit</span></div>
        </section>

        <section className="section collections-section" id="collections">
          <div className="section-heading">
            <div>
              <div className="eyebrow">FIND YOUR NEXT FAVORITE</div>
              <h2>Made for every <em>ride.</em></h2>
            </div>
            <div className="carousel-controls">
              <button onClick={() => scrollCollections(-1)} aria-label="Previous collections"><ChevronLeft size={20} /></button>
              <button onClick={() => scrollCollections(1)} aria-label="Next collections"><ChevronRight size={20} /></button>
            </div>
          </div>
          <div className="collection-track" ref={carouselRef}>
            {collections.map((collection, index) => (
              <a
                href="#shop"
                className={`collection-card ${collection.className}`}
                key={collection.name}
                onClick={() => setActiveFilter('All gear')}
              >
                <img src={collection.image} alt="" loading="lazy" />
                <div className="collection-shade" />
                <div className="collection-copy">
                  <span>{collection.tag}</span>
                  <h3>{collection.name}</h3>
                  <span className="collection-link">Explore <ArrowUpRight size={16} /></span>
                </div>
                <span className="collection-number">0{index + 1}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="section shop-section" id="shop">
          <div className="section-heading shop-heading">
            <div>
              <div className="eyebrow">THE GOOD STUFF</div>
              <h2>Trail favorites<span className="period">.</span></h2>
            </div>
            <div className="filter-tabs" role="group" aria-label="Filter products">
              {['All gear', 'Apparel', 'Headwear', 'Drinkware', 'Youth'].map((filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? 'filter-tab is-active' : 'filter-tab'}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.logoOverlay && (
                    <img
                      className={`product-logo product-logo--${product.category.toLowerCase()}`}
                      src={transparentLogoPath}
                      alt="Backroad Braap logo printed on the product"
                      loading="lazy"
                    />
                  )}
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <button className="quick-add" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>
                    <Plus size={19} />
                  </button>
                </div>
                <div className="product-meta">
                  <div>
                    <h3>{product.name}</h3>
                    <span>{product.color}</span>
                  </div>
                  <strong>{money(product.price)}</strong>
                </div>
                <button className="add-link" onClick={() => addToCart(product)}>
                  Add to bag <ArrowUpRight size={14} />
                </button>
              </article>
            ))}
          </div>
          <div className="shop-more"><span>MADE FOR MUD, MILES & MEMORIES</span><a href="#collections">Browse collections <ArrowRight size={15} /></a></div>
        </section>

        <section className="story-banner" id="story">
          <div className="story-image" role="img" aria-label="Snowmobiles ready for a winter trail ride" />
          <div className="story-copy">
            <div className="eyebrow">A LITTLE ABOUT US</div>
            <h2>Braap more,<br /><em>worry less.</em></h2>
            <p>
              Backroad Braap is for ATV adventures, dirt bike days, snowmobile mornings, and the crew that always says “one more loop.” Designed by Ashley Casey for families who'd rather be riding.
            </p>
            <a className="text-link" href="#newsletter">Come ride with us <ArrowRight size={15} /></a>
            <span className="story-stamp">BACKROAD<br />BRAAP<br /><small>EST. 2026</small></span>
          </div>
        </section>

        <section className="newsletter" id="newsletter">
          <div>
            <div className="eyebrow">NOTES FROM THE BACKROAD</div>
            <h2>A little more <em>braap</em> in your inbox.</h2>
            <p>New gear, good stories, and the occasional excuse to get outside.</p>
          </div>
          <form className="newsletter-form" onSubmit={submitNewsletter}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" type="email" placeholder="Your email address" required />
            <button type="submit" aria-label="Join the mailing list">{subscribed ? <Check size={19} /> : <ArrowRight size={19} />}</button>
            {subscribed && <span className="newsletter-confirmation">You're on the list. See you out there!</span>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home" aria-label="Backroad Braap home">
            <img src={logoPath} alt="" className="brand-logo" />
            <span className="brand-copy">
              <strong>BACKROAD</strong><b>BRAAP</b>
              <small>FOR FAMILIES WHO'D RATHER BE RIDING</small>
            </span>
          </a>
          <p>For families who'd rather be riding.<br />Designed by Ashley Casey.</p>
          <a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="instagram-dot" cx="17.5" cy="6.5" r="1" />
            </svg>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 BACKROAD BRAAP. RIDE KIND.</span>
          <span>BUILT FOR THE BACKROADS <span className="benefit-star">✳</span></span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {cartOpen && (
        <div className="drawer-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setCartOpen(false)
        }}>
          <aside className="cart-drawer" aria-label="Shopping cart" aria-modal="true" role="dialog">
            <div className="drawer-header">
              <div><span className="eyebrow">YOUR GOOD STUFF</span><h2>Your bag <span>({cartCount})</span></h2></div>
              <button onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={21} /></button>
            </div>
            {orderPlaced ? (
              <div className="cart-empty order-success">
                <span className="success-icon"><Check size={24} /></span>
                <h3>Looking good!</h3>
                <p>This is a checkout preview—no payment was taken and no order was placed.</p>
                <button className="button button-dark" onClick={() => { setCartOpen(false); setOrderPlaced(false) }}>Keep exploring</button>
              </div>
            ) : cart.length === 0 ? (
              <div className="cart-empty">
                <ShoppingBag size={34} strokeWidth={1.3} />
                <h3>Your bag's taking a trail break.</h3>
                <p>There's plenty of room for something good.</p>
                <button className="button button-dark" onClick={() => setCartOpen(false)}>Shop the gear</button>
              </div>
            ) : (
              <>
                <div className="cart-lines">
                  {cart.map(({ product, quantity }) => (
                    <div className="cart-line" key={product.id}>
                      <img src={product.image} alt="" />
                      <div className="cart-line-info">
                        <h3>{product.name}</h3>
                        <span>{product.color}</span>
                        <div className="quantity-control">
                          <button onClick={() => changeQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}><Minus size={13} /></button>
                          <span>{quantity}</span>
                          <button onClick={() => changeQuantity(product.id, 1)} aria-label={`Add one ${product.name}`}><Plus size={13} /></button>
                        </div>
                      </div>
                      <strong>{money(product.price * quantity)}</strong>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div className="shipping-note">
                    <Truck size={16} />
                    {subtotal >= 100 ? 'Nice! You unlocked free shipping.' : `You're ${money(100 - subtotal)} away from free shipping.`}
                  </div>
                  <div className="shipping-progress"><span style={{ width: `${Math.min(subtotal, 100)}%` }} /></div>
                  <div className="summary-row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                  <div className="summary-row"><span>Shipping</span><strong>{shipping === 0 ? 'FREE' : money(shipping)}</strong></div>
                  <div className="summary-row summary-total"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div>
                  <button className="button button-dark checkout-button" onClick={() => setOrderPlaced(true)}>
                    Checkout preview <ArrowRight size={16} />
                  </button>
                  <div className="payment-note">
                    <CreditCard size={15} />
                    <span>Cards accepted at secure checkout</span>
                    <div className="card-brands" aria-label="Visa, Mastercard, and American Express">VISA&nbsp; MC&nbsp; AMEX</div>
                  </div>
                  <p className="demo-disclaimer">Demo only — no payment details are collected and no charges are made.</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

export default App
