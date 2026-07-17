// ==========================================
// Capa de servicios: encapsula TODA la comunicación
// con la API de terceros (Fake Store API).
// Ninguna ruta llama a axios directamente: siempre
// pasa por aquí. Esto es lo que hace que la arquitectura
// esté desacoplada -> si mañana cambiamos de proveedor
// de API, solo se toca este archivo.
// ==========================================
const axios = require('axios');

const BASE_URL = process.env.FAKESTORE_API_URL || 'https://fakestoreapi.com';

// Cliente axios preconfigurado con timeout y baseURL
const client = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
});

/**
 * Obtiene el catálogo completo de productos.
 * @returns {Promise<Array>}
 */
async function getAllProducts() {
  const { data } = await client.get('/products');
  return data;
}

/**
 * Obtiene un producto por id.
 * @param {string|number} id
 * @returns {Promise<Object|null>}
 */
async function getProductById(id) {
  const { data } = await client.get(`/products/${id}`);
  return data; // fakestoreapi regresa null si no existe
}

/**
 * Obtiene el listado de categorías disponibles.
 * @returns {Promise<Array<string>>}
 */
async function getCategories() {
  const { data } = await client.get('/products/categories');
  return data;
}

/**
 * Obtiene productos filtrados por categoría.
 * @param {string} category
 * @returns {Promise<Array>}
 */
async function getProductsByCategory(category) {
  const { data } = await client.get(`/products/category/${encodeURIComponent(category)}`);
  return data;
}

module.exports = {
  getAllProducts,
  getProductById,
  getCategories,
  getProductsByCategory,
};
