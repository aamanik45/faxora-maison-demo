import { dishes, money, RESTAURANT, CATEGORIES, type Dish } from './config';
import Admin from './Admin';
import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
    ArrowRight,
    ArrowUpRight,
    Check,
    Clock,
    MapPin,
    Menu as MenuIcon,
    Minus,
    Plus,
    Search,
    ShoppingBag,
    X
} from 'lucide-react';


type Cart = Record<number, number>;

export default function App() {
    const [menuItems, setMenuItems] = useState<Dish[]>(() => {
        try {
            const saved = localStorage.getItem('maison-admin-dishes');
            return saved ? JSON.parse(saved) : dishes;
        } catch {
            return dishes;
        }
    });
    const [category, setCategory] = useState('All');
    const [query, setQuery] = useState('');
    const [cart, setCart] = useState<Cart>(() => {
        try {
            return JSON.parse(localStorage.getItem('maison-cart') || '{}');
        } catch {
            return {};
        }
    });

    const [cartOpen, setCartOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [checkout, setCheckout] = useState(false);
    const [orderSent, setOrderSent] = useState(false);
    const [reservation, setReservation] = useState(false);
    const [reserved, setReserved] = useState(false);

    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [customerAddress, setCustomerAddress] = useState('');

    useEffect(() => {
        localStorage.setItem('maison-cart', JSON.stringify(cart));
    }, [cart]);

    const filtered = useMemo(
        () =>
            menuItems.filter(
                d =>
                    (category === 'All' || d.category === category) &&
                    (d.name.toLowerCase().includes(query.toLowerCase()) ||
                        d.desc.toLowerCase().includes(query.toLowerCase()))
            ),
        [category, query, menuItems]
    );
    useEffect(() => {
        const syncMenu = () => {
            try {
                const saved = localStorage.getItem('maison-admin-dishes');
                setMenuItems(saved ? JSON.parse(saved) : dishes);
            } catch {
                setMenuItems(dishes);
            }
        };

        window.addEventListener('storage', syncMenu);

        return () => {
            window.removeEventListener('storage', syncMenu);
        };
    }, []);

    const count = Object.values(cart).reduce((a, b) => a + b, 0);

    const total = Object.entries(cart).reduce(
        (sum, [id, q]) =>
            sum + (menuItems.find(d => d.id === Number(id))?.price || 0) * q,
        0
    );

    const add = (id: number) =>
        setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));

    const change = (id: number, n: number) =>
        setCart(c => {
            const next = { ...c };
            if (n <= 0) delete next[id];
            else next[id] = n;
            return next;
        });

    const nav = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setMobileOpen(false);
    };
    const submitReservation = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const data = new FormData(e.currentTarget);

        const message = `
Hello Maison! I'd like to reserve a table.

Name: ${data.get('name')}
Date: ${data.get('date')}
Time: ${data.get('time')}
Guests: ${data.get('guests')}
Phone: ${data.get('phone')}
  `.trim();

        const url = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`;

        window.open(url, '_blank');
        setReserved(true);
    };

    const submitOrder = (e: FormEvent) => {
        e.preventDefault();

        const items = Object.entries(cart)
            .map(([id, q]) => {
                const dish = menuItems.find(d => d.id === Number(id));
                return dish
                    ? `${q} x ${dish.name} = ${money(dish.price * q)}`
                    : '';
            })
            .filter(Boolean)
            .join('\n');

        const message = `
Hello Maison! I'd like to place an order.

${items}

Total: ${money(total)}

Name: ${customerName}
Phone: ${customerPhone}
Delivery address: ${customerAddress}
  `.trim();

        const url = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`;

        window.open(url, '_blank');
        setOrderSent(true);
    };
    if (window.location.pathname === '/admin') {
        return <Admin />;
    }

    return (
        <div className="site">
            <div className="topline">
                <span>AN INVITATION TO SLOW DOWN</span>
                <span className="top-right">
                    <Clock size={12} /> OPEN DAILY · {RESTAURANT.openingHours}
                </span>
            </div>

            <header className="header">
                <a className="brand" href="#">
                    <span className="brand-mark">{RESTAURANT.shortName}</span>
                    <span>
                        {RESTAURANT.name}
                        <small>{RESTAURANT.tagline}</small>
                    </span>
                </a>

                <nav className={mobileOpen ? 'nav open' : 'nav'}>
                    <button onClick={() => nav('story')}>OUR STORY</button>
                    <button onClick={() => nav('menu')}>THE MENU</button>
                    <button onClick={() => nav('experience')}>EXPERIENCE</button>
                    <button onClick={() => setReservation(true)}>RESERVATIONS</button>
                </nav>

                <div className="head-actions">
                    <button className="bag" onClick={() => setCartOpen(true)}>
                        <ShoppingBag size={17} />
                        <span>ORDER</span>
                        <b>{count}</b>
                    </button>
                    <button
                        className="mobile-toggle"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X /> : <MenuIcon />}
                    </button>
                </div>
            </header>

            <main>
                <section className="hero">
                    <div className="hero-image"></div>
                    <div className="hero-shade"></div>
                    <div className="hero-content">
                        <p className="eyebrow">
                            <span></span> {RESTAURANT.heroEyebrow}
                        </p>

                        <h1>
                            {RESTAURANT.heroTitle}
                            <br />
                            <em>{RESTAURANT.heroHighlight}</em> {RESTAURANT.heroEnding}
                        </h1>

                        <p className="hero-copy">
                            {RESTAURANT.heroDescription}
                        </p>
                        <div className="hero-buttons">
                            <button className="btn-gold" onClick={() => nav('menu')}>
                                EXPLORE THE MENU <ArrowUpRight size={15} />
                            </button>
                            <button className="text-btn" onClick={() => setReservation(true)}>
                                RESERVE A TABLE <ArrowRight size={15} />
                            </button>
                        </div>
                    </div>
                    <div className="hero-bottom">
                        <span>EST. MMXXIV · {RESTAURANT.location}</span>
                        <span>01 / 04</span>
                    </div>
                    <div className="vertical-note">A LITTLE MORE THAN A MEAL</div>
                </section>

                <section className="intro section" id="story">
                    <div className="section-kicker">01 — THE MAISON PHILOSOPHY</div>
                    <div className="intro-grid">
                        <h2>Made with care.<br /><em>Remembered</em> for longer.</h2>
                        <div className="intro-text">
                            <p>
                                At Maison, we believe the finest meals are never just about what’s on the plate.
                                They’re about thoughtful ingredients, unhurried conversations, and the simple pleasure of being together.
                            </p>
                            <a onClick={() => nav('experience')}>
                                DISCOVER OUR STORY <ArrowUpRight size={14} />
                            </a>
                        </div>
                    </div>
                </section>

                <section className="feature" id="experience">
                    <div className="feature-photo"></div>
                    <div className="feature-panel">
                        <div className="section-kicker">02 — THE EXPERIENCE</div>
                        <p className="feature-overline">A SENSE OF OCCASION</p>
                        <h2>Every detail,<br /><em>considered.</em></h2>
                        <p>
                            From the first welcome to the last little bite, every part of your visit is designed to feel effortless, personal, and just a little special.
                        </p>
                        <button className="outline-btn" onClick={() => setReservation(true)}>
                            MAKE IT AN EVENING <ArrowUpRight size={15} />
                        </button>
                    </div>
                </section>

                <section className="menu-section section" id="menu">
                    <div className="menu-heading">
                        <div>
                            <div className="section-kicker">03 — FROM OUR KITCHEN</div>
                            <h2>A menu with<br /><em>a point of view.</em></h2>
                        </div>
                        <p>
                            Seasonal inspiration, thoughtful technique, and ingredients that speak for themselves.
                        </p>
                    </div>

                    <div className="menu-toolbar">
                        <div className="filters">
                            {CATEGORIES.map(c => (
                                <button
                                    key={c}
                                    className={category === c ? 'active' : ''}
                                    onClick={() => setCategory(c)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                        <label className="search">
                            <Search size={15} />
                            <input
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                placeholder="Find a dish..."
                            />
                            {query && <button onClick={() => setQuery('')}><X size={14} /></button>}
                        </label>
                    </div>

                    <div className="dish-grid">
                        {filtered.map(d => (
                            <article className="dish-card" key={d.id}>
                                <div className="dish-image">
                                    <img src={d.image} alt={d.name} />
                                    {d.tag && <span className="dish-tag">{d.tag}</span>}
                                    <button className="quick-add" onClick={() => add(d.id)} aria-label={`Add ${d.name}`}>
                                        <Plus size={17} />
                                    </button>
                                </div>
                                <div className="dish-info">
                                    <div>
                                        <span className="dish-category">{d.category}</span>
                                        <h3>{d.name}</h3>
                                        <p>{d.desc}</p>
                                    </div>
                                    <strong>{money(d.price)}</strong>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className="empty">No dishes found. Try another search.</div>
                    )}

                    <div className="menu-foot">
                        <span>MENU PRICES IN BDT · SAMPLE DEMO MENU</span>
                        <button onClick={() => setCartOpen(true)}>
                            VIEW YOUR ORDER <ArrowUpRight size={14} />
                        </button>
                    </div>
                </section>

                <section className="quote">
                    <div className="quote-mark">“</div>
                    <p>There is no sincerer love<br />than the love of food.</p>
                    <span>— GEORGE BERNARD SHAW</span>
                </section>

                <section className="visit section">
                    <div className="visit-photo"></div>
                    <div className="visit-content">
                        <div className="section-kicker">04 — COME FIND US</div>
                        <h2>Your table<br /><em>is waiting.</em></h2>
                        <p>Make an evening of it. We’ll take care of the rest.</p>
                        <div className="visit-details">
                            <div>
                                <MapPin size={16} />
                                <span>
                                    {RESTAURANT.location}
                                    <br />
                                    <small>{RESTAURANT.addressNote}</small>
                                </span>
                            </div>
                            <div>
                                <Clock size={16} />
                                <span>
                                    Every day
                                    <br />
                                    <small>{RESTAURANT.openingHours}</small>
                                </span>
                            </div>
                        </div>
                        <button className="btn-gold" onClick={() => setReservation(true)}>
                            RESERVE YOUR TABLE <ArrowUpRight size={15} />
                        </button>
                    </div>
                </section>
            </main>

            <footer>
                <div className="footer-main">
                    <a className="brand" href="#">
                        <span className="brand-mark">{RESTAURANT.shortName}</span>
                        <span>
                            {RESTAURANT.name}
                            <small>{RESTAURANT.tagline}</small>
                        </span>
                    </a>
                    <p>{RESTAURANT.slogan}</p>
                    <a className="social" href="https://instagram.com" target="_blank" rel="noreferrer">
                        <span style={{ fontWeight: 700 }}>IG</span> FOLLOW ALONG
                    </a>
                </div>
                <div className="footer-bottom">
                    <span>© 2026 MAISON. A FAXORA DEMO EXPERIENCE.</span>
                    <span>CRAFTED WITH INTENTION.</span>
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button>
                </div>
            </footer>

            {cartOpen && (
                <div
                    className="overlay"
                    onMouseDown={e => {
                        if (e.target === e.currentTarget) {
                            setCartOpen(false);
                            setCheckout(false);
                        }
                    }}
                >
                    <aside className="drawer">
                        <div className="drawer-head">
                            <div>
                                <span className="section-kicker">YOUR SELECTION</span>
                                <h2>{checkout ? 'Checkout' : 'Your order'}</h2>
                            </div>
                            <button className="icon-btn" onClick={() => { setCartOpen(false); setCheckout(false); }}>
                                <X />
                            </button>
                        </div>

                        {orderSent ? (
                            <div className="success">
                                <div className="success-icon"><Check /></div>
                                <h3>Order prepared.</h3>
                                <p>Your WhatsApp order message is ready. Send it to Maison to complete your order.</p>
                                <button className="btn-gold" onClick={() => {
                                    setOrderSent(false);
                                    setCheckout(false);
                                    setCartOpen(false);
                                    setCart({});
                                }}>DONE</button>
                            </div>
                        ) : checkout ? (
                            <form className="checkout-form" onSubmit={submitOrder}>
                                <button type="button" className="back-link" onClick={() => setCheckout(false)}>
                                    ← BACK TO ORDER
                                </button>
                                <p className="muted">Your details</p>
                                <label>Full name
                                    <input required value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Your name" />
                                </label>
                                <label>Phone number
                                    <input required value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} placeholder="+880 1XXXXXXXXX" />
                                </label>
                                <label>Delivery address
                                    <textarea required value={customerAddress} onChange={e => setCustomerAddress(e.target.value)} placeholder="House, road, area..." />
                                </label>
                                <div className="total-line"><span>Order total</span><b>{money(total)}</b></div>
                                <button className="btn-gold full" type="submit">PREPARE ORDER <ArrowRight size={15} /></button>
                                <small className="fine-print">Demo checkout only. No payment is collected.</small>
                            </form>
                        ) : (
                            <>
                                {count === 0 ? (
                                    <div className="empty-cart">
                                        <ShoppingBag size={30} />
                                        <h3>Your bag is waiting.</h3>
                                        <p>Add something delicious from our menu.</p>
                                        <button className="outline-btn" onClick={() => { setCartOpen(false); nav('menu'); }}>
                                            EXPLORE MENU
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <div className="cart-items">
                                            {Object.entries(cart).map(([id, q]) => {
                                                const d = menuItems.find(x => x.id === Number(id));
                                                if (!d) return null;
                                                return (
                                                    <div className="cart-item" key={id}>
                                                        <img src={d.image} alt={d.name} />
                                                        <div className="cart-item-info">
                                                            <h3>{d.name}</h3>
                                                            <b>{money(d.price)}</b>
                                                            <div className="qty">
                                                                <button onClick={() => change(d.id, q - 1)}><Minus size={13} /></button>
                                                                <span>{q}</span>
                                                                <button onClick={() => change(d.id, q + 1)}><Plus size={13} /></button>
                                                            </div>
                                                        </div>
                                                        <button className="remove" onClick={() => change(d.id, 0)}><X size={15} /></button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        <div className="cart-bottom">
                                            <div className="total-line"><span>Subtotal</span><b>{money(total)}</b></div>
                                            <small>Delivery charges, if applicable, are confirmed separately.</small>
                                            <button className="btn-gold full" onClick={() => setCheckout(true)}>
                                                CONTINUE TO CHECKOUT <ArrowRight size={15} />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </>
                        )}
                    </aside>
                </div>
            )}


            {reservation && (
                <div
                    className="modal-backdrop"
                    onMouseDown={e => {
                        if (e.target === e.currentTarget) {
                            setReservation(false);
                        }
                    }}
                >
                    <div className="reservation-modal">
                        <button
                            className="icon-btn close-modal"
                            onClick={() => {
                                setReservation(false);
                                setReserved(false);
                            }}
                        >
                            <X />
                        </button>

                        {reserved ? (
                            <div className="success">
                                <div className="success-icon">
                                    <Check />
                                </div>
                                <h3>Request prepared.</h3>
                                <p>
                                    Your WhatsApp reservation message is ready.
                                    Send it to Maison to request your booking.
                                </p>
                                <button
                                    className="btn-gold"
                                    onClick={() => {
                                        setReservation(false);
                                        setReserved(false);
                                    }}
                                >
                                    CLOSE
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="section-kicker">
                                    A PLACE AT OUR TABLE
                                </div>

                                <h2>Reserve a <em>moment.</em></h2>

                                <p className="muted">
                                    Tell us a little about your visit.
                                </p>

                                <form
                                    className="checkout-form"
                                    onSubmit={submitReservation}
                                >
                                    <label>
                                        Your name
                                        <input
                                            name="name"
                                            required
                                            placeholder="Full name"
                                        />
                                    </label>

                                    <label>
                                        Date
                                        <input
                                            name="date"
                                            type="date"
                                            required
                                            min={new Date().toISOString().slice(0, 10)}
                                        />
                                    </label>

                                    <label>
                                        Time
                                        <select
                                            name="time"
                                            required
                                            defaultValue=""
                                        >
                                            <option value="" disabled>
                                                Select time
                                            </option>
                                            {[
                                                '12:00 PM',
                                                '1:00 PM',
                                                '2:00 PM',
                                                '6:00 PM',
                                                '7:00 PM',
                                                '8:00 PM',
                                                '9:00 PM',
                                                '10:00 PM'
                                            ].map(t => (
                                                <option key={t} value={t}>
                                                    {t}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <label>
                                        Guests
                                        <select
                                            name="guests"
                                            defaultValue="2"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                                                <option key={n} value={n}>
                                                    {n} {n === 1 ? 'guest' : 'guests'}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <label>
                                        Phone
                                        <input
                                            name="phone"
                                            type="tel"
                                            required
                                            placeholder="+880 1XXXXXXXXX"
                                        />
                                    </label>

                                    <button
                                        className="btn-gold full"
                                        type="submit"
                                    >
                                        REQUEST A TABLE <ArrowRight size={15} />
                                    </button>

                                    <small className="fine-print">
                                        Demo frontend: your WhatsApp message will be prepared for confirmation.
                                    </small>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}

        </div >
    );
}
