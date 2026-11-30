const API_BASE_URL = 'http://localhost:3000/api';

// Catálogo de respaldo local en caso de abrir index.html sin iniciar Node.js
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    name: 'Blazer Estructurado Lino Crudo',
    category: 'Mujer',
    price: 1490,
    tag: 'Nuevo',
    sizes: ['XS', 'S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    description: 'Blazer de corte sastre relajado confeccionado en mezcla de lino transpirable y algodón orgánico. Botonadura frontal en tono carey.'
  },
  {
    id: 2,
    name: 'Sobrecamisa Minimalista Lana',
    category: 'Hombre',
    price: 1350,
    tag: 'Bestseller',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80',
    description: 'Sobrecamisa versátil de caída limpia con bolsillos frontales ocultos y acabado suave al tacto.'
  },
  {
    id: 3,
    name: 'Vestido Midi Satén Arena',
    category: 'Mujer',
    price: 1290,
    tag: 'Esencial',
    sizes: ['XS', 'S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    description: 'Vestido midi de corte al bies con brillo sutil y tirantes ajustables para silueta fluida.'
  },
  {
    id: 4,
    name: 'Pantalón Plisado Wide-Leg',
    category: 'Hombre',
    price: 1120,
    tag: 'Nuevo',
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
    description: 'Pantalón de pinzas con pierna recta amplia y cintura estructurada para uso diario o formal.'
  },
  {
    id: 5,
    name: 'Bolso Tote Piel Vegana Topo',
    category: 'Accesorios',
    price: 980,
    tag: 'Limitado',
    sizes: ['Única'],
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    description: 'Bolso estructurado de gran capacidad con compartimento interior acolchado y herrajes mate.'
  },
  {
    id: 6,
    name: 'Gabardina Clásica Impermeable',
    category: 'Mujer',
    price: 1890,
    tag: 'Bestseller',
    sizes: ['S', 'M', 'L'],
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
    description: 'Gabardina larga con cinturón ajustable y acabado repelente al agua de tacto sedoso.'
  },
  {
    id: 7,
    name: 'Camiseta Heavyweight Algodón Pima',
    category: 'Hombre',
    price: 590,
    tag: 'Esencial',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    description: 'Camiseta de gramaje alto (260 gsm) en algodón Pima peruano con cuello acanalado reforzado.'
  },
  {
    id: 8,
    name: 'Gafas de Sol Acetato Carei',
    category: 'Accesorios',
    price: 750,
    tag: 'Nuevo',
    sizes: ['Única'],
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
    description: 'Armazón geométrico pulido a mano con lentes polarizadas y protección UV400.'
  }
];

const LaceAPI = {
  async getProducts() {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) throw new Error('Backend no disponible');
      return await response.json();
    } catch (error) {
      console.info('Usando catálogo local de respaldo (backend apagado).');
      return FALLBACK_PRODUCTS;
    }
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
      // Simulación local si no está encendido Node.js
      return {
        orderId: `LACE-${Math.floor(100000 + Math.random() * 900000)}`,
        status: 'Confirmado (Modo Local)',
        ...orderPayload
      };
    }
  }
};
