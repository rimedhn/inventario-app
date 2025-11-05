import type { Producto } from './inventario';
import { clasificarInventario, agregarStock, totalizarPorCategoria } from './inventario';

// Inventario de prueba
const inventarioInicial: Producto[] = [
  {
    id: 1,
    nombre: 'Smartphone',
    categoria: 'Electrónica',
    precio: 250,
    stock: 10,
    proveedor: 'TechCorp',
  },
  {
    id: 2,
    nombre: 'Camiseta',
    categoria: 'Textil',
    precio: 20,
    stock: 3,
  },
  {
    id: 3,
    nombre: 'Manzanas',
    categoria: 'Alimentos',
    precio: 1.5,
    stock: 0,
    proveedor: 'Frutas SA',
  },
  {
    id: 4,
    nombre: 'Auriculares',
    categoria: 'Electrónica',
    precio: 30,
    stock: 5,
  },
];

// Prueba de clasificación
const reporte = clasificarInventario(inventarioInicial[2]);
console.log('Reporte clasificando producto:\n', JSON.stringify(reporte, null, 2));

// Prueba de actualización
const productoActualizado = agregarStock(inventarioInicial[1], 5);
console.log('Producto actualizado:\n', JSON.stringify(productoActualizado, null, 2));

// Prueba de totalización
const totalAlimentos = totalizarPorCategoria(inventarioInicial, 'Alimentos');
console.log('Total inventario de Alimentos:', totalAlimentos);

export {};