// 1. Modelado de Datos
export type Categoria = 'Electrónica' | 'Alimentos' | 'Textil';

export interface Producto {
  id: number;
  nombre: string;
  categoria: Categoria;
  precio: number;
  stock: number;
  proveedor?: string;
}

export type EstadoInventario = 'Disponible' | 'Bajo Stock' | 'Agotado';

export interface ReporteProducto {
  producto: Producto;
  estado: EstadoInventario;
}

// 2. Tipado Estricto de Funciones

/**
 * Analiza el nivel de stock de un producto y le asigna un EstadoInventario.
 */
export function clasificarInventario(producto: Producto): ReporteProducto {
  let estado: EstadoInventario;
  if (producto.stock === 0) {
    estado = 'Agotado';
  } else if (producto.stock <= 5) {
    estado = 'Bajo Stock';
  } else {
    estado = 'Disponible';
  }
  return { producto, estado };
}

/**
 * Actualiza el stock de un producto (sin mutar el objeto original).
 */
export function agregarStock(producto: Producto, cantidad: number): Producto {
  return {
    ...producto,
    stock: producto.stock + cantidad,
  };
}

/**
 * Calcula el valor total de inventario para una categoría específica.
 */
export function totalizarPorCategoria(
  inventario: Producto[],
  categoria: Categoria
): number {
  return inventario
    .filter((prod) => prod.categoria === categoria)
    .reduce((total, prod) => total + prod.precio * prod.stock, 0);
}