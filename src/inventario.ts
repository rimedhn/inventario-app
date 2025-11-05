// Modelado de datos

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

// Funciones estrictamente tipadas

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

export function agregarStock(producto: Producto, cantidad: number): Producto {
  return {
    ...producto,
    stock: producto.stock + cantidad,
  };
}

export function totalizarPorCategoria(
  inventario: Producto[],
  categoria: Categoria
): number {
  return inventario
    .filter((prod) => prod.categoria === categoria)
    .reduce((total, prod) => total + prod.precio * prod.stock, 0);
}