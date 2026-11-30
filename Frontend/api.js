const API_BASE_URL = 'http://localhost:3000/api';
const FALLBACK_PRODUCTS = [
  
  {
    id: 1,
    name: 'Hoodie Boxy Heavyweight 480gsm',
    category: 'Tops & Hoodies',
    fit: 'BOXY FIT',
    price: 1390,
    tag: 'DROP 04',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    description: 'Sudadera sin cordones de corte cuadrado (boxy) con hombros caídos y lavado ácido carbón en algodón de 480 gramos.'
  },
  {
    id: 2,
    name: 'Pantalón Parachute Cargo Tech',
    category: 'Cargo & Denim',
    fit: 'WIDE / BAGGY',
    price: 1450,
    tag: 'TRENDING 2026',
    sizes: ['28', '30', '32', '34'],
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
    description: 'Cargo técnico en nylon ripstop repelente al agua con pinzas articuladas en rodillas y ajustadores elásticos en tobillo.'
  },
  {
    id: 3,
    name: 'Chamarra Cropped Racing Cuero Vegano',
    category: 'Outerwear',
    fit: 'CROPPED BOXY',
    price: 2190,
    tag: 'LIMITED',
    sizes: ['S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
    description: 'Chamarra corta estilo moto-urbana con paneles contrastantes, cierre metálico doble vía y forro satinado.'
  },
  {
    id: 4,
    name: 'Jeans Baggy Raw Selvedge 14oz',
    category: 'Cargo & Denim',
    fit: 'SUPER BAGGY',
    price: 1580,
    tag: 'BESTSELLER',
    sizes: ['28', '30', '32', '34'],
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80',
    description: 'Mezclilla rígida de 14 onzas con caída amplia sobre el calzado y costuras reforzadas en contraste.'
  },
  {
    id: 5,
    name: 'Jersey Retro Blokecore 026',
    category: 'Tops & Hoodies',
    fit: 'RELAXED FIT',
    price: 990,
    tag: 'NEO-Y2K',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    description: 'Jersey deportivo de malla transpirable con cuello polo acanalado y gráficos tipográficos inspirados en archivos de los 2000.'
  },
  {
    id: 6,
    name: 'Chaleco Utilitario Multi-Pockets',
    category: 'Outerwear',
    fit: 'MODULAR FIT',
    price: 1290,
    tag: 'GORPCORE',
    sizes: ['S/M', 'L/XL'],
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    description: 'Chaleco táctico ligero con 6 compartimentos frontales, hebillas de liberación rápida y malla interior respirable.'
  },
  {
    id: 7,
    name: 'Sling Bag Crossbody Nylon Balístico',
    category: 'Accesorios',
    fit: 'ONE SIZE',
    price: 780,
    tag: 'ESSENTIAL',
    sizes: ['Única'],
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    description: 'Bolso cruzado ergonómico con cierre termosellado impermeable, correa ajustable y mosquetón metálico.'
  },
  {
    id: 8,
    name: 'Lentes Shield Wraparound 2026',
    category: 'Accesorios',
    fit: 'SPORT-TECH',
    price: 850,
    tag: 'NEW',
    sizes: ['Única'],
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    description: 'Gafas envolventes de estética futurista con mica espejada plata y armazón ultraligero.'
  }
];

const URBAN_LOOKS_2026 = [
  {
    id: 'look-01',
    code: 'LOOK 01 // NEO-GORPCORE',
    title: 'Asfalto & Utilidad Técnica',
    vibe: 'Capas funcionales resistentes al clima urbano con silueta amplia y accesorios tácticos.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    productIds: [6, 2, 7]
  },
  {
    id: 'look-02',
    code: 'LOOK 02 // RAW STREET BOXY',
    title: 'Proporción Cropped & Baggy',
    vibe: 'El contraste clave de 2026: chamarra corta estructurada arriba con denim súper amplio abajo.',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    productIds: [3, 4, 8]
  },
  {
    id: 'look-03',
    code: 'LOOK 03 // BLOKECORE ARCHIVE',
    title: 'Estética Jersey & Heavy Cotton',
    vibe: 'Inspiración deportiva retro mezclada con algodón pesado de calle para uso diario.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
    productIds: [5, 1, 7]
  }
];

const LaceAPI = {
  async getProducts() {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) throw new Error('Backend no disponible');
      return await response.json();
    } catch (error) {
      return FALLBACK_PRODUCTS;
    }
  },

  getLooks() {
    return URBAN_LOOKS_2026;
  },

  async createOrder(orderPayload) {
    try {
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      if (!response.ok) throw new Error('Error al registrar orden');
      return await response.json();
    } catch (error) {
      return {
        orderId: `LACE-${Math.floor(100000 + Math.random() * 900000)}`,
        status: 'Confirmado (Modo Local)',
        ...orderPayload
      };
    }
  }
};
