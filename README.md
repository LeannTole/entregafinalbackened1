# 🛍️ Backend E-commerce Ropa - UrbanWave

Proyecto final backend desarrollado con Node.js, Express y MongoDB.

## Funcionalidades

### Productos

- Listado de productos con:
  - Paginación
  - Filtros por categoría o disponibilidad
  - Ordenamiento por precio (asc/desc)

### Carritos

- Crear carrito
- Agregar productos
- Eliminar productos
- Actualizar cantidades
- Vaciar carrito
- Populate de productos

### Vistas (Handlebars)

- `/products` → listado con paginación
- `/products/:pid` → detalle de producto
- `/carts/:cid` → vista del carrito

---

## Tecnologías Usadas

- Node.js
- Express
- MongoDB + Mongoose
- Handlebars

---

## Cómo ejecutar

--- bash
npm install
npm run dev
