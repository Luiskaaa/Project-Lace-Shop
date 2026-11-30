const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Servir archivos del proyecto para que funcione directo en http://localhost:3000
const projectRoot = path.join(__dirname, '..');
app.use(express.static(projectRoot));

// Redirigir la raíz directamente a la interfaz de la tienda
app.get('/', (req, res) => {
  res.redirect('/Interfaz/index.html');
});

// Ruta GET: Obtener catálogo de ropa
app.get('/api/products', (req, res) => {
  const filePath = path.join(__dirname, 'data', 'products.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'No se pudo leer el catálogo de productos.' });
    }
    res.json(JSON.parse(data));
  });
});

// Almacenamiento en memoria de órdenes recibidas durante la sesión
const orders = [];

// Ruta POST: Registrar un pedido nuevo
app.post('/api/orders', (req, res) => {
  const { customer, items, total } = req.body;

  if (!customer || !items || items.length === 0) {
    return res.status(400).json({ error: 'Datos del pedido incompletos.' });
  }

  const newOrder = {
    orderId: `LACE-${Date.now().toString().slice(-6)}`,
    status: 'Confirmado',
    customer,
    items,
    total,
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);
  console.log('Nuevo pedido registrado:', newOrder.orderId, '-', customer.name);
  res.status(201).json(newOrder);
});

// Ruta GET: Consultar órdenes realizadas
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log(`Servidor LACE activo en http://localhost:${PORT}`);
});
