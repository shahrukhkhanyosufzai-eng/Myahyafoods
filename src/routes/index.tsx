import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: YahyaFoodsHome,
})

// ── Types ──────────────────────────────────────────────────────────────────
interface CartItem {
  id: string
  name: string
  price: number
  qty: number
  image: string
}

interface Product {
  id: string
  name: string
  subtitle: string
  price: number
  originalPrice: number
  image: string
  badge?: string
}

// ── Data ───────────────────────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  {
    id: 'velvet-signature',
    name: 'Velvet Almonds',
    subtitle: 'Signature Box — 200g',
    price: 24.99,
    originalPrice: 29.99,
    image: '/Photoroom-20260519_100146144 (1).jpg',
    badge: 'Best Seller',
  },
  {
    id: 'velvet-gift',
    name: 'Velvet Almonds',
    subtitle: 'Luxury Gift Box — 400g',
    price: 44.99,
    originalPrice: 54.99,
    image: '/Photoroom-20260519_115710038.jpg',
    badge: 'Gift Pick',
  },
  {
    id: 'velvet-classic',
    name: 'Velvet Almonds',
    subtitle: 'Classic Pouch — 150g',
    price: 16.99,
    originalPrice: 19.99,
    image: '/Photoroom-20260519_120123290.jpg',
  },
]

const REVIEWS = [
  { name: 'Sarah M.', text: 'Absolutely divine. The chocolate coating is silky smooth and the almond crunch is perfect.' },
  { name: 'James K.', text: 'Gifted these to my wife — she was speechless. The packaging alone feels like luxury.' },
  { name: 'Aisha R.', text: "Best chocolate almonds I've ever tasted. I order a new box every month." },
  { name: 'Thomas B.', text: 'The Belgian chocolate quality is unmistakable. Worth every penny.' },
  { name: 'Priya S.', text: 'Brought these to a dinner party and everyone demanded to know where I got them.' },
  { name: 'Omar F.', text: 'Crispy almond inside, flawless velvet chocolate outside. Simply perfect.' },
]

// ── Main Component ─────────────────────────────────────────────────────────
function YahyaFoodsHome() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'velvet-signature': 1,
    'velvet-gift': 1,
    'velvet-classic': 1,
  })
  const [navScrolled, setNavScrolled] = useState(false)
  const [addedId, setAddedId] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [cartOpen])

  const totalItems = cart.reduce((s, i) => s + i.qty, 0)
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0)

  function addToCart(product: Product, qty: number) {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { id: product.id, name: `${product.name} — ${product.subtitle}`, price: product.price, qty, image: product.image }]
    })
    setAddedId(product.id)
    setTimeout(() => setAddedId(null), 1200)
    setCartOpen(true)
  }

  function updateCartQty(id: string, delta: number) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
  }

  function removeFromCart(id: string) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  function setQty(id: string, delta: number) {
    setQuantities(prev => ({ ...prev, [id]: Math.max(1, (prev[id] || 1) + delta) }))
  }

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100vh' }}>
      <Navbar totalItems={totalItems} onCartClick={() => setCartOpen(true)} scrolled={navScrolled} />
      <HeroSection
        onOrder={() => {
          const p = PRODUCTS[0]
          addToCart(p, quantities[p.id] || 1)
        }}
      />
      <ProductSpotlight
        products={PRODUCTS}
        quantities={quantities}
        onQtyChange={setQty}
        onAddToCart={addToCart}
        addedId={addedId}
      />
      <QualityHighlights />
      <ReviewsSection />
      <UrgencyBanner />
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        cart={cart}
        total={totalPrice}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={removeFromCart}
      />

      {/* Overlay */}
      <div
        onClick={() => setCartOpen(false)}
        style={{
          position: 'fixed', inset: 0, zIndex: 40,
          backgroundColor: 'rgba(60,42,33,0.45)',
          opacity: cartOpen ? 1 : 0,
          pointerEvents: cartOpen ? 'all' : 'none',
          transition: 'opacity 0.35s ease',
        }}
      />
    </div>
  )
}

// ── Navbar ─────────────────────────────────────────────────────────────────
function Navbar({ totalItems, onCartClick, scrolled }: {
  totalItems: number
  onCartClick: () => void
  scrolled: boolean
}) {
  return (
    <nav
      className="navbar-blur"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.75)',
        borderBottom: scrolled ? '1px solid #E8E4DF' : '1px solid transparent',
        transition: 'all 0.3s ease-in-out',
        padding: '0 24px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="/IMG_20260512_193619 (2).jpg"
            alt="Yahya Foods logo"
            style={{ height: 42, width: 42, borderRadius: '50%', objectFit: 'cover', border: '2px solid #D4AF37' }}
          />
          <span className="font-serif" style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.08em', color: '#3C2A21' }}>
            YAHYA FOODS
          </span>
        </div>

        {/* Nav links — hidden on mobile */}
        <div style={{ display: 'flex', gap: 36 }} className="hidden md:flex">
          {['Shop', 'Our Story', 'Quality', 'Reviews'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              style={{ fontSize: 14, fontWeight: 400, color: '#3C2A21', textDecoration: 'none', letterSpacing: '0.04em', transition: 'color 0.2s ease' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#D4AF37')}
              onMouseLeave={e => (e.currentTarget.style.color = '#3C2A21')}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Cart */}
        <button
          onClick={onCartClick}
          aria-label="Open cart"
          style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: '#3C2A21' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {totalItems > 0 && (
            <span style={{
              position: 'absolute', top: 0, right: 0,
              backgroundColor: '#D4AF37', color: '#3C2A21',
              borderRadius: '50%', width: 18, height: 18,
              fontSize: 10, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}

// ── Hero Section ───────────────────────────────────────────────────────────
function HeroSection({ onOrder }: { onOrder: () => void }) {
  return (
    <section
      id="shop"
      style={{
        paddingTop: 100, paddingBottom: 80,
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F9F8F6 100%)',
        minHeight: '100vh',
        display: 'flex', alignItems: 'center',
      }}
    >
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 60, alignItems: 'center',
      }}>
        {/* Left: Copy */}
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            backgroundColor: 'rgba(212,175,55,0.12)',
            border: '1px solid rgba(212,175,55,0.35)',
            borderRadius: 100, padding: '6px 16px', marginBottom: 28,
          }}>
            <span style={{ fontSize: 12, color: '#D4AF37', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              ✦ Premium Chocolate Almonds
            </span>
          </div>

          <h1 className="font-serif gold-underline-left" style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 700,
            lineHeight: 1.15, color: '#3C2A21', margin: '0 0 8px',
          }}>
            Experience<br />
            <em style={{ fontStyle: 'italic' }}>Pure Indulgence.</em>
          </h1>
          <h2 className="font-serif" style={{
            fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 600,
            color: '#D4AF37', margin: '12px 0 24px',
          }}>
            Velvet Almonds.
          </h2>

          <p style={{ fontSize: 17, lineHeight: 1.75, color: '#5C4033', maxWidth: 480, margin: '0 0 36px', fontWeight: 300 }}>
            Premium California almonds enveloped in smooth, velvety Belgian chocolate. Crafted for the true connoisseur — every bite is a moment of pure luxury.
          </p>

          {/* Stars */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {'★★★★★'.split('').map((s, i) => (
                <span key={i} className="star" style={{ fontSize: 18 }}>{s}</span>
              ))}
            </div>
            <span style={{ fontSize: 14, color: '#8A7B72', fontWeight: 500 }}>4.9 · 2,400+ Happy Customers</span>
          </div>

          <button
            onClick={onOrder}
            className="btn-shimmer"
            style={{
              color: '#FFFFFF', border: 'none',
              padding: '16px 36px', borderRadius: 8,
              fontSize: 15, fontWeight: 600, cursor: 'pointer',
              letterSpacing: '0.04em', display: 'block',
              width: '100%', maxWidth: 380,
            }}
          >
            Order The Velvet Box — Buy Now
          </button>
          <p style={{ fontSize: 12, color: '#8A7B72', marginTop: 12, letterSpacing: '0.04em' }}>
            🚚 Fast Express Delivery &nbsp;|&nbsp; 🎁 Premium Sealed Packaging
          </p>
        </div>

        {/* Right: Product image */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            position: 'relative', borderRadius: 24, overflow: 'hidden',
            boxShadow: '0 32px 80px rgba(60,42,33,0.18)',
            maxWidth: 500, width: '100%', aspectRatio: '4/5',
          }}>
            <img
              src="/Photoroom-20260519_121520270.jpg"
              alt="Velvet Almonds hero product"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            {/* Price badge */}
            <div style={{
              position: 'absolute', bottom: 24, left: 24,
              backgroundColor: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(8px)',
              borderRadius: 12, padding: '12px 20px',
              boxShadow: '0 8px 24px rgba(60,42,33,0.15)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 22, color: '#D4AF37' }}>✦</span>
                <div>
                  <div style={{ fontSize: 11, color: '#8A7B72', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Starting from</div>
                  <div className="font-serif" style={{ fontSize: 22, fontWeight: 700, color: '#3C2A21' }}>$16.99</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Product Spotlight ──────────────────────────────────────────────────────
function ProductSpotlight({ products, quantities, onQtyChange, onAddToCart, addedId }: {
  products: Product[]
  quantities: Record<string, number>
  onQtyChange: (id: string, delta: number) => void
  onAddToCart: (product: Product, qty: number) => void
  addedId: string | null
}) {
  return (
    <section id="our-story" style={{ backgroundColor: '#F9F8F6', padding: '96px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: 12 }}>
            The Velvet Experience
          </p>
          <h2 className="font-serif gold-underline" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#3C2A21', margin: 0 }}>
            Choose Your Indulgence
          </h2>
          <p style={{ color: '#8A7B72', marginTop: 20, fontSize: 16, maxWidth: 480, margin: '20px auto 0', lineHeight: 1.7 }}>
            Every box is hand-sealed with our signature gold foil ribbon — perfect for gifting or your own daily ritual.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              qty={quantities[product.id] || 1}
              onQtyChange={onQtyChange}
              onAddToCart={onAddToCart}
              isAdded={addedId === product.id}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, qty, onQtyChange, onAddToCart, isAdded }: {
  product: Product
  qty: number
  onQtyChange: (id: string, delta: number) => void
  onAddToCart: (product: Product, qty: number) => void
  isAdded: boolean
}) {
  return (
    <div
      className="product-card transition-base"
      style={{
        backgroundColor: '#FFFFFF', borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(60,42,33,0.07)',
        border: '1px solid #E8E4DF',
        position: 'relative',
      }}
    >
      {product.badge && (
        <div style={{
          position: 'absolute', top: 16, left: 16, zIndex: 2,
          backgroundColor: '#D4AF37', color: '#FFFFFF',
          fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
          padding: '4px 12px', borderRadius: 100,
        }}>
          {product.badge}
        </div>
      )}

      <div style={{ aspectRatio: '4/3', overflow: 'hidden', backgroundColor: '#F9F8F6' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        />
      </div>

      <div style={{ padding: '24px 24px 28px' }}>
        <p style={{ fontSize: 11, color: '#D4AF37', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', margin: '0 0 6px' }}>
          Yahya Foods
        </p>
        <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 700, color: '#3C2A21', margin: '0 0 4px' }}>{product.name}</h3>
        <p style={{ fontSize: 13, color: '#8A7B72', margin: '0 0 14px' }}>{product.subtitle}</p>

        <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
          {'★★★★★'.split('').map((s, i) => <span key={i} className="star" style={{ fontSize: 14 }}>{s}</span>)}
          <span style={{ fontSize: 12, color: '#8A7B72', marginLeft: 6 }}>(5.0)</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 20 }}>
          <span className="font-serif" style={{ fontSize: 26, fontWeight: 700, color: '#3C2A21' }}>${product.price}</span>
          <span style={{ fontSize: 14, color: '#C0B0A8', textDecoration: 'line-through' }}>${product.originalPrice}</span>
          <span style={{ fontSize: 12, backgroundColor: 'rgba(212,175,55,0.15)', color: '#B8941D', padding: '2px 8px', borderRadius: 4, fontWeight: 600 }}>
            Save ${(product.originalPrice - product.price).toFixed(2)}
          </span>
        </div>

        {/* Qty selector */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16, border: '1px solid #E8E4DF', borderRadius: 8, width: 'fit-content' }}>
          <button
            className="qty-btn transition-base"
            onClick={() => onQtyChange(product.id, -1)}
            style={{ width: 38, height: 38, background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#3C2A21', borderRadius: '8px 0 0 8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            −
          </button>
          <span style={{ width: 40, textAlign: 'center', fontSize: 15, fontWeight: 600, color: '#3C2A21' }}>{qty}</span>
          <button
            className="qty-btn transition-base"
            onClick={() => onQtyChange(product.id, 1)}
            style={{ width: 38, height: 38, background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#3C2A21', borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            +
          </button>
        </div>

        <button
          onClick={() => onAddToCart(product, qty)}
          className="transition-base"
          style={{
            width: '100%', padding: '13px 0',
            backgroundColor: isAdded ? '#D4AF37' : '#3C2A21',
            color: '#FFFFFF', border: 'none', borderRadius: 8,
            fontSize: 14, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.04em',
          }}
        >
          {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

// ── Quality Highlights ─────────────────────────────────────────────────────
function QualityHighlights() {
  const highlights = [
    {
      icon: '⬡',
      title: 'Handpicked California Almonds',
      desc: 'Perfectly roasted to achieve the ultimate crunch — only Grade A, single-origin almonds make the cut.',
    },
    {
      icon: '◈',
      title: 'Silky Belgian Chocolate',
      desc: 'Rich, smooth, and flawlessly melted. Sourced from the finest Belgian chocolatiers for an unrivalled coat.',
    },
    {
      icon: '✦',
      title: 'The Artisan Polish',
      desc: 'Our signature multi-layer velvet sheen finish — a flawless, lustrous exterior that melts on your tongue.',
    },
  ]

  return (
    <section id="quality" style={{ backgroundColor: '#FFFFFF', padding: '96px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: 12 }}>
            Uncompromising Standards
          </p>
          <h2 className="font-serif gold-underline" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#3C2A21', margin: 0 }}>
            What Makes Velvet Elite
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 2 }}>
          {highlights.map((h, i) => (
            <div
              key={i}
              className="transition-base"
              style={{
                padding: '48px 40px', textAlign: 'center',
                borderRight: i < 2 ? '1px solid #E8E4DF' : 'none',
                cursor: 'default',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#F9F8F6')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              <div style={{
                width: 72, height: 72, margin: '0 auto 28px',
                borderRadius: '50%',
                backgroundColor: 'rgba(212,175,55,0.1)',
                border: '1.5px solid rgba(212,175,55,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, color: '#D4AF37',
              }}>
                {h.icon}
              </div>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 700, color: '#3C2A21', marginBottom: 16 }}>{h.title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: '#8A7B72', margin: 0 }}>{h.desc}</p>
            </div>
          ))}
        </div>

        {/* Photo strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginTop: 64 }}>
          {[
            '/Photoroom-20260519_115833225.jpg',
            '/Photoroom-20260519_121430196.jpg',
            '/Photoroom-20260519_121750737.jpg',
          ].map((src, i) => (
            <div key={i} style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '1', boxShadow: '0 4px 20px rgba(60,42,33,0.1)' }}>
              <img
                src={src}
                alt={`Velvet Almonds detail ${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Reviews ────────────────────────────────────────────────────────────────
function ReviewsSection() {
  const doubled = [...REVIEWS, ...REVIEWS]

  return (
    <section id="reviews" style={{ backgroundColor: '#F9F8F6', padding: '96px 0', overflow: 'hidden' }}>
      <div style={{ textAlign: 'center', marginBottom: 56, padding: '0 24px' }}>
        <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: 12 }}>
          What People Say
        </p>
        <h2 className="font-serif gold-underline" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#3C2A21', margin: 0 }}>
          Loved by Connoisseurs
        </h2>
      </div>

      <div style={{ overflow: 'hidden', userSelect: 'none' }}>
        <div className="ticker-track" style={{ gap: 20, padding: '0 10px' }}>
          {doubled.map((r, i) => (
            <div
              key={i}
              style={{
                backgroundColor: '#FFFFFF', borderRadius: 16,
                padding: '28px 32px', minWidth: 300, maxWidth: 320,
                border: '1px solid #E8E4DF',
                boxShadow: '0 2px 12px rgba(60,42,33,0.06)',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', gap: 2, marginBottom: 14 }}>
                {'★★★★★'.split('').map((s, j) => <span key={j} className="star" style={{ fontSize: 14 }}>{s}</span>)}
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: '#5C4033', margin: '0 0 16px', fontStyle: 'italic' }}>"{r.text}"</p>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#3C2A21', margin: 0 }}>— {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Urgency Banner ─────────────────────────────────────────────────────────
function UrgencyBanner() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #3C2A21 0%, #5C4033 100%)',
      padding: '80px 24px', textAlign: 'center',
    }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div style={{ fontSize: 36, marginBottom: 20 }}>🎁</div>
        <h2 className="font-serif" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, color: '#FFFFFF', marginBottom: 16 }}>
          The Perfect Gift or Personal Treat
        </h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.75)', lineHeight: 1.75, marginBottom: 36, fontWeight: 300 }}>
          Order today to receive our signature <strong style={{ color: '#D4AF37' }}>gold-foil luxury gift bag</strong> — complimentary with every purchase. Limited to the first 200 orders daily.
        </p>
        <a
          href="#our-story"
          style={{
            backgroundColor: '#D4AF37', color: '#3C2A21',
            padding: '14px 32px', borderRadius: 8, textDecoration: 'none',
            fontSize: 15, fontWeight: 700, letterSpacing: '0.04em',
            display: 'inline-block', transition: 'all 0.3s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#E8C84A'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#D4AF37'; e.currentTarget.style.transform = 'translateY(0)' }}
        >
          Shop Now — Claim Your Gift Bag
        </a>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 20, letterSpacing: '0.04em' }}>
          🔒 Secure Checkout · 🚚 Express Delivery · ✨ Luxury Packaging
        </p>
      </div>
    </section>
  )
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ backgroundColor: '#1A110B', color: 'rgba(255,255,255,0.55)', padding: '48px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <img
              src="/IMG_20260512_193619 (2).jpg"
              alt="Yahya Foods"
              style={{ height: 36, width: 36, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #D4AF37' }}
            />
            <span className="font-serif" style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.08em' }}>YAHYA FOODS</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.75, maxWidth: 260 }}>
            Crafting premium confections for discerning palates since 2018. Every batch, a labour of love.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
          {[
            { title: 'Shop', links: ['Velvet Almonds', 'Gift Boxes', 'Bulk Orders'] },
            { title: 'Company', links: ['Our Story', 'Quality Promise', 'Contact'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ color: '#D4AF37', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>{col.title}</h4>
              {col.links.map(l => (
                <div
                  key={l}
                  style={{ fontSize: 14, marginBottom: 8, cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#FFFFFF')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >
                  {l}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1200, margin: '32px auto 0', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, textAlign: 'center', fontSize: 12 }}>
        © 2026 Yahya Foods. All rights reserved. · Premium Confections Crafted with Love
      </div>
    </footer>
  )
}

// ── Cart Drawer ────────────────────────────────────────────────────────────
function CartDrawer({ open, cart, total, onClose, onUpdateQty, onRemove }: {
  open: boolean
  cart: CartItem[]
  total: number
  onClose: () => void
  onUpdateQty: (id: string, delta: number) => void
  onRemove: (id: string) => void
}) {
  return (
    <div style={{
      position: 'fixed', top: 0, right: 0, height: '100%', zIndex: 50,
      width: 'min(420px, 100vw)',
      backgroundColor: '#FFFFFF',
      boxShadow: '-8px 0 48px rgba(60,42,33,0.18)',
      display: 'flex', flexDirection: 'column',
      transform: open ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
    }}>
      {/* Header */}
      <div style={{ padding: '24px 28px', borderBottom: '1px solid #E8E4DF', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 className="font-serif" style={{ fontSize: 22, fontWeight: 700, color: '#3C2A21', margin: 0 }}>Your Cart</h3>
          <p style={{ fontSize: 13, color: '#8A7B72', margin: '4px 0 0' }}>{cart.length} item{cart.length !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: '#8A7B72', padding: 4 }}>✕</button>
      </div>

      {/* Items */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 28px' }}>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#8A7B72' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
            <p style={{ fontSize: 16 }}>Your cart is empty</p>
            <p style={{ fontSize: 14 }}>Add some Velvet Almonds to get started.</p>
          </div>
        ) : (
          cart.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: 16, padding: '16px 0', borderBottom: '1px solid #F0EDE8' }}>
              <div style={{ width: 72, height: 72, borderRadius: 10, overflow: 'hidden', flexShrink: 0, backgroundColor: '#F9F8F6' }}>
                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#3C2A21', margin: '0 0 4px', lineHeight: 1.4 }}>{item.name}</p>
                <p className="font-serif" style={{ fontSize: 16, fontWeight: 700, color: '#3C2A21', margin: '0 0 10px' }}>${item.price.toFixed(2)}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #E8E4DF', borderRadius: 6 }}>
                    <button
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="qty-btn transition-base"
                      style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer', color: '#3C2A21', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px 0 0 6px' }}
                    >−</button>
                    <span style={{ width: 32, textAlign: 'center', fontSize: 14, fontWeight: 600, color: '#3C2A21' }}>{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="qty-btn transition-base"
                      style={{ width: 30, height: 30, background: 'none', border: 'none', cursor: 'pointer', color: '#3C2A21', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0 6px 6px 0' }}
                    >+</button>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#C0B0A8', fontSize: 13, padding: 0 }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Checkout footer */}
      {cart.length > 0 && (
        <div style={{ padding: '24px 28px', borderTop: '1px solid #E8E4DF', backgroundColor: '#FAFAF9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: '#8A7B72' }}>Subtotal</span>
            <span className="font-serif" style={{ fontSize: 20, fontWeight: 700, color: '#3C2A21' }}>${total.toFixed(2)}</span>
          </div>
          <p style={{ fontSize: 12, color: '#B0A090', marginBottom: 20 }}>Shipping & taxes calculated at checkout</p>
          <button
            className="btn-shimmer"
            style={{
              width: '100%', padding: '16px', color: '#FFFFFF',
              border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700,
              cursor: 'pointer', letterSpacing: '0.04em',
            }}
          >
            Proceed to Secure Checkout →
          </button>
          <p style={{ fontSize: 11, textAlign: 'center', color: '#C0B0A8', marginTop: 12, letterSpacing: '0.04em' }}>
            🔒 256-bit SSL Encrypted · Safe & Secure
          </p>
        </div>
      )}
    </div>
  )
}
