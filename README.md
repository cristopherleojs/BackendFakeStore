# Repo 2 — Backend / Capa de Servicios

Servidor Node.js + Express que expone un API propia (`/products`) y, internamente,
consume la [Fake Store API](https://fakestoreapi.com). El frontend nunca le pega
directo a Fake Store: siempre pasa por este servidor. Esa indirección es la que
demuestra el desacople de la arquitectura SOA.

## Stack
- Node.js + Express
- axios (peticiones HTTP async/await)
- cors
- dotenv

## Estructura
```
backend/
├── server.js               # Punto de entrada, puerto 4000
├── routes/
│   └── products.js         # Rutas HTTP (delgadas)
├── services/
│   └── fakestoreService.js # Toda la comunicación con Fake Store API vive aquí
├── .env.example
└── package.json
```

## Instalación y ejecución

```bash
npm install
cp .env.example .env   # ajusta valores si hace falta
npm start
```

El servidor queda escuchando en `http://localhost:4000`.

## Variables de entorno (`.env`)

| Variable            | Descripción                                  | Default                  |
|---------------------|-----------------------------------------------|---------------------------|
| `FAKESTORE_API_URL` | URL base de la API de terceros consumida      | `https://fakestoreapi.com` |
| `PORT`              | Puerto en el que corre este backend           | `4000`                    |
| `CORS_ORIGIN`       | Origen permitido para CORS (el frontend)      | `http://localhost:3000`   |

## Endpoints

| Método | Ruta                          | Descripción                                       |
|--------|-------------------------------|----------------------------------------------------|
| GET    | `/health`                     | Healthcheck del servicio                            |
| GET    | `/products`                   | Catálogo completo (soporta `?category=`)            |
| GET    | `/products/categories`        | Lista de categorías disponibles                     |
| GET    | `/products/:id`                | Un producto por id                                  |

### Ejemplo de respuesta `GET /products`
```json
{
  "success": true,
  "count": 20,
  "data": [
    { "id": 1, "title": "...", "price": 109.95, "category": "men's clothing", "image": "..." }
  ]
}
```

## Manejo de errores
Si la Fake Store API falla o no responde, este backend **no se cae**: responde
`502` con un mensaje claro para que el frontend pueda mostrar su estado de error.

## Flujo de datos
```
Cliente (React/Vue, :3000)
   → GET http://localhost:4000/products
      → Backend (Express, :4000)
         → GET https://fakestoreapi.com/products
      ← JSON de Fake Store API
   ← JSON propio del backend
```
