
export type Dish = {
    id: number;
    name: string;
    desc: string;
    price: number;
    category: string;
    image: string;
    tag?: string;
};

export const RESTAURANT = {
    name: 'MAISON',
    shortName: 'M.',
    tagline: 'THE ART OF DINING',
    slogan: 'Good food. Beautifully lived.',
    location: 'Gulshan Avenue, Dhaka',
    addressNote: 'Bangladesh · Demo address',
    openingHours: '12 PM — 11 PM',
    whatsapp: '8801741393847',
    currency: '৳',
    instagram: 'https://instagram.com',
    heroEyebrow: 'A TABLE WORTH GATHERING AROUND',
    heroTitle: 'Good food.',
    heroHighlight: 'Beautifully',
    heroEnding: 'lived.',
    heroDescription: 'An intimate celebration of flavour, craft, and the moments that bring us together.',
};
export const CATEGORIES = [
    'All',
    'Starters',
    'Mains',
    'Desserts',
    'Drinks',
];

export const money = (n: number) =>
    `${RESTAURANT.currency}${n.toLocaleString('en-BD')}`;

export const dishes: Dish[] = [
    {
        id: 1,
        name: 'Truffle Mushroom Risotto',
        desc: 'Arborio rice, wild mushrooms, parmesan crisp, black truffle oil.',
        price: 1450,
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=900&q=85',
        tag: 'Chef’s choice'
    },
    {
        id: 2,
        name: 'Burrata & Heirloom Tomato',
        desc: 'Creamy burrata, heritage tomatoes, basil oil, toasted sourdough.',
        price: 980,
        category: 'Starters',
        image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=900&q=85'
    },
    {
        id: 3,
        name: 'Pan-Seared Salmon',
        desc: 'Crisp-skin salmon, lemon beurre blanc, seasonal greens.',
        price: 1850,
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=85'
    },
    {
        id: 4,
        name: 'Classic Beef Tenderloin',
        desc: 'Chargrilled tenderloin, pomme purée, peppercorn jus.',
        price: 2250,
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85',
        tag: 'Signature'
    },
    {
        id: 5,
        name: 'Wild Prawn Linguine',
        desc: 'Hand-cut pasta, tiger prawns, garlic, chilli, white wine.',
        price: 1680,
        category: 'Mains',
        image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&q=85'
    },
    {
        id: 6,
        name: 'Dark Chocolate Fondant',
        desc: 'Warm chocolate centre, vanilla bean gelato, sea salt.',
        price: 750,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85'
    },
    {
        id: 7,
        name: 'Baked Basque Cheesecake',
        desc: 'Burnt-top cheesecake, berry compote, fresh cream.',
        price: 680,
        category: 'Desserts',
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=85'
    },
    {
        id: 8,
        name: 'Citrus Garden Salad',
        desc: 'Baby leaves, orange, fennel, candied walnut, citrus dressing.',
        price: 720,
        category: 'Starters',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85'
    },
    {
        id: 9,
        name: 'Maison Iced Tea',
        desc: 'House-brewed black tea, citrus, rosemary, a little sparkle.',
        price: 420,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900&q=85'
    },
    {
        id: 10,
        name: 'Espresso Martini',
        desc: 'Vodka, fresh espresso, coffee liqueur.',
        price: 850,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900&q=85'
    }

];
