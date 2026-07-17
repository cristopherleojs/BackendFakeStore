// ==========================================
// Rutas de productos. Las rutas son "delgadas":
// solo reciben la petición HTTP, llaman a la capa
// de servicios (fakestoreService) y devuelven la
// respuesta. Toda la lógica de red vive en el servicio.
// ==========================================
const express = require('express');
const router = express.Router();
const fakestoreService = require('../services/fakestoreService');

// GET /products -> catálogo completo
// Soporta ?category=xxxx como filtro opcional (usa la capa de servicios igual)
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;

    const products = category
      ? await fakestoreService.getProductsByCategory(category)
      : await fakestoreService.getAllProducts();

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error('[GET /products] Error:', error.message);
    res.status(502).json({
      success: false,
      message: 'No se pudo obtener el catálogo de productos desde la API externa.',
    });
  }
});

// GET /products/categories -> lista de categorías disponibles
router.get('/categories', async (req, res) => {
  try {
    const categories = await fakestoreService.getCategories();
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    console.error('[GET /products/categories] Error:', error.message);
    res.status(502).json({
      success: false,
      message: 'No se pudieron obtener las categorías desde la API externa.',
    });
  }
});

// GET /products/:id -> un solo producto
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: 'El id del producto debe ser numérico.',
      });
    }

    const product = await fakestoreService.getProductById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `No se encontró un producto con id ${id}.`,
      });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error(`[GET /products/${req.params.id}] Error:`, error.message);
    res.status(502).json({
      success: false,
      message: 'No se pudo obtener el producto desde la API externa.',
    });
  }
});

module.exports = router;
