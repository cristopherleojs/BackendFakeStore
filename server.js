// ==========================================
// Repo 2: Backend / Capa de Servicios
// Servidor Node.js + Express - CORS + .env - Puerto 4000
//
// Responsabilidad única: exponer un API propia y estable
// (/products) que internamente consulta la Fake Store API
// (https://fakestoreapi.com). El frontend NUNCA le pega
// directo a Fake Store: siempre pasa por este servidor.
// Esto es lo que separa las responsabilidades en la
// arquitectura SOA -> el cliente no sabe (ni le importa)
// de dónde vienen realmente los datos.
// ==========================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const productsRouter = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// ---- Middlewares ----
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

// Log simple de cada petición (útil para la defensa / evidencia en el reporte)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// ---- Rutas ----
app.get('/', (req, res) => {
  res.json({
    service: 'FakeStore Backend - Capa de Servicios',
    status: 'ok',
    endpoints: ['/products', '/products/:id', '/products/categories', '/health'],
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

app.use('/products', productsRouter);

// ---- 404 ----
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Ruta no encontrada.' });
});

// ---- Manejador de errores general ----
app.use((err, req, res, next) => {
  console.error('Error no controlado:', err);
  res.status(500).json({ success: false, message: 'Error interno del servidor.' });
});

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
  console.log(`CORS habilitado para: ${CORS_ORIGIN}`);
});
