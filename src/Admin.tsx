
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
    LayoutDashboard, Utensils, Settings, Plus, Search,
    Pencil, Trash2, X, Save, ArrowUpRight, LogOut
} from 'lucide-react';
import { dishes, RESTAURANT, CATEGORIES, type Dish } from './config';
import './Admin.css';

const STORAGE_KEY = 'maison-admin-dishes';

export default function Admin() {
    const [menu, setMenu] = useState<Dish[]>(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : dishes;
        } catch {
            return dishes;
        }
    });

    const [activeTab, setActiveTab] = useState('Dashboard');
    const [search, setSearch] = useState('');
    const [editing, setEditing] = useState<Dish | null>(null);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(menu));
    }, [menu]);

    const blankDish: Dish = {
        id: Date.now(),
        name: '',
        desc: '',
        price: 0,
        category: 'Mains',
        image: '',
        tag: ''
    };

    const openNewDish = () => {
        setEditing({ ...blankDish, id: Date.now() });
        setShowForm(true);
    };

    const saveDish = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editing) return;

        const exists = menu.some(d => d.id === editing.id);

        if (exists) {
            setMenu(current =>
                current.map(d => d.id === editing.id ? editing : d)
            );
        } else {
            setMenu(current => [...current, editing]);
        }

        setShowForm(false);
        setEditing(null);
    };

    const deleteDish = (id: number) => {
        if (window.confirm('Delete this menu item?')) {
            setMenu(current => current.filter(d => d.id !== id));
        }
    };

    const filteredMenu = menu.filter(d =>
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.category.toLowerCase().includes(search.toLowerCase())
    );

    const stats = [
        { label: 'Menu Items', value: menu.length, icon: Utensils },
        { label: 'Categories', value: new Set(menu.map(d => d.category)).size, icon: LayoutDashboard },
        { label: 'Restaurant', value: RESTAURANT.name, icon: Settings }
    ];

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <a className="admin-logo" href="/">
                    <span>F.</span>
                    <div>FAXORA<small>RESTAURANT CMS</small></div>
                </a>

                <div className="admin-label">WORKSPACE</div>

                <button
                    className={activeTab === 'Dashboard' ? 'admin-nav active' : 'admin-nav'}
                    onClick={() => setActiveTab('Dashboard')}
                >
                    <LayoutDashboard size={18} /> Dashboard
                </button>

                <button
                    className={activeTab === 'Menu' ? 'admin-nav active' : 'admin-nav'}
                    onClick={() => setActiveTab('Menu')}
                >
                    <Utensils size={18} /> Menu Management
                </button>

                <button
                    className={activeTab === 'Settings' ? 'admin-nav active' : 'admin-nav'}
                    onClick={() => setActiveTab('Settings')}
                >
                    <Settings size={18} /> Restaurant Settings
                </button>

                <div className="admin-sidebar-bottom">
                    <a href="/" className="admin-back">
                        <LogOut size={17} /> Back to Website
                    </a>
                    <small>FAXORA · MAISON DEMO</small>
                </div>
            </aside>

            <main className="admin-main">
                <header className="admin-topbar">
                    <div>
                        <span>WORKSPACE / {activeTab.toUpperCase()}</span>
                        <h1>{activeTab}</h1>
                    </div>
                    <a href="/" target="_blank" rel="noreferrer" className="preview-link">
                        View Website <ArrowUpRight size={15} />
                    </a>
                </header>

                {activeTab === 'Dashboard' && (
                    <>
                        <section className="admin-welcome">
                            <div>
                                <span>WELCOME TO YOUR WORKSPACE</span>
                                <h2>{RESTAURANT.name} <em>Overview</em></h2>
                                <p>Manage your restaurant's digital presence from one place.</p>
                            </div>
                            <Utensils size={55} />
                        </section>

                        <div className="admin-stats">
                            {stats.map(item => {
                                const Icon = item.icon;
                                return (
                                    <div className="admin-stat" key={item.label}>
                                        <div className="stat-icon"><Icon size={20} /></div>
                                        <span>{item.label}</span>
                                        <strong>{item.value}</strong>
                                    </div>
                                );
                            })}
                        </div>

                        <section className="admin-panel">
                            <div className="panel-heading">
                                <div>
                                    <span>YOUR RESTAURANT</span>
                                    <h2>Quick overview</h2>
                                </div>
                                <button className="admin-primary" onClick={() => setActiveTab('Menu')}>
                                    Manage Menu <ArrowUpRight size={15} />
                                </button>
                            </div>
                            <p className="admin-note">
                                Your dashboard is running in demo mode. Menu changes are saved in this browser.
                            </p>
                        </section>
                    </>
                )}

                {activeTab === 'Menu' && (
                    <section className="admin-panel menu-manager">
                        <div className="panel-heading">
                            <div>
                                <span>YOUR FOOD CATALOGUE</span>
                                <h2>Menu Management</h2>
                                <p>Manage dishes, prices and menu images.</p>
                            </div>
                            <button className="admin-primary" onClick={openNewDish}>
                                <Plus size={16} /> Add New Dish
                            </button>
                        </div>

                        <div className="admin-toolbar">
                            <div className="admin-search">
                                <Search size={16} />
                                <input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search dishes..."
                                />
                            </div>
                            <span>{filteredMenu.length} items</span>
                        </div>

                        <div className="admin-table-wrap">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Dish</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredMenu.map(dish => (
                                        <tr key={dish.id}>
                                            <td>
                                                <div className="admin-dish">
                                                    <img src={dish.image} alt="" />
                                                    <div>
                                                        <strong>{dish.name}</strong>
                                                        <small>{dish.tag || 'Regular menu item'}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{dish.category}</td>
                                            <td>{RESTAURANT.currency}{dish.price.toLocaleString('en-BD')}</td>
                                            <td>
                                                <div className="table-actions">
                                                    <button
                                                        title="Edit dish"
                                                        onClick={() => {
                                                            setEditing({ ...dish });
                                                            setShowForm(true);
                                                        }}
                                                    >
                                                        <Pencil size={16} />
                                                    </button>
                                                    <button
                                                        title="Delete dish"
                                                        className="delete-action"
                                                        onClick={() => deleteDish(dish.id)}
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {filteredMenu.length === 0 && (
                                <p className="admin-empty">No menu items found.</p>
                            )}
                        </div>
                    </section>
                )}

                {activeTab === 'Settings' && (
                    <section className="admin-panel">
                        <div className="panel-heading">
                            <div>
                                <span>BUSINESS PROFILE</span>
                                <h2>Restaurant Settings</h2>
                            </div>
                        </div>
                        <p className="admin-note">
                            Restaurant identity is currently configured in <code>src/config.ts</code>.
                            We'll add editable settings and persistent saving in the next step.
                        </p>
                        <div className="settings-preview">
                            <span>RESTAURANT NAME</span>
                            <strong>{RESTAURANT.name}</strong>
                            <span>TAGLINE</span>
                            <strong>{RESTAURANT.tagline}</strong>
                            <span>LOCATION</span>
                            <strong>{RESTAURANT.location}</strong>
                            <span>OPENING HOURS</span>
                            <strong>{RESTAURANT.openingHours}</strong>
                        </div>
                    </section>
                )}
            </main>

            {showForm && editing && (
                <div className="admin-modal-backdrop" onMouseDown={e => {
                    if (e.target === e.currentTarget) setShowForm(false);
                }}>
                    <form className="admin-form" onSubmit={saveDish}>
                        <div className="admin-form-heading">
                            <div>
                                <span>MENU EDITOR</span>
                                <h2>{menu.some(d => d.id === editing.id) ? 'Edit Dish' : 'Add New Dish'}</h2>
                            </div>
                            <button type="button" onClick={() => setShowForm(false)}><X /></button>
                        </div>

                        <label>Dish name
                            <input required value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} />
                        </label>

                        <label>Description
                            <textarea required value={editing.desc} onChange={e => setEditing({ ...editing, desc: e.target.value })} />
                        </label>

                        <div className="admin-form-row">
                            <label>Price
                                <input type="number" min="0" required value={editing.price} onChange={e => setEditing({ ...editing, price: Number(e.target.value) })} />
                            </label>
                            <label>Category
                                <select value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value })}>
                                    {CATEGORIES.filter(c => c !== 'All').map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <label>Dish Image URL
                            <input
                                required
                                type="url"
                                value={editing.image}
                                onChange={e => setEditing({ ...editing, image: e.target.value })}
                                placeholder="https://example.com/food.jpg"
                            />
                        </label>

                        {editing.image.trim() && (
                            <div style={{ marginTop: 8 }}>
                                <span style={{ display: 'block', marginBottom: 8, fontSize: 12, opacity: 0.7 }}>
                                    IMAGE PREVIEW
                                </span>
                                <img
                                    src={editing.image}
                                    alt="Dish preview"
                                    style={{
                                        display: 'block',
                                        width: '100%',
                                        maxHeight: 190,
                                        objectFit: 'cover',
                                        borderRadius: 8,
                                    }}
                                />
                            </div>
                        )}

                        <label>Tag (optional)
                            <input value={editing.tag || ''} onChange={e => setEditing({ ...editing, tag: e.target.value })} placeholder="e.g. Chef's choice" />
                        </label>

                        <button className="admin-primary save-dish" type="submit">
                            <Save size={16} /> Save Dish
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
