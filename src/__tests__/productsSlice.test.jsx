
import { describe, it, expect } from 'vitest';

import productsReducer, {
  setProducts,
} from '../redux/slices/productsSlice';

describe('Pruebas del productsSlice', () => {

  it('debe inicializar el estado con los productos del catálogo', () => {
    const state = productsReducer(undefined, {
      type: 'unknown',
    });

    expect(state.items).toBeInstanceOf(Array);
    expect(state.items.length).toBeGreaterThan(0);
    expect(state.status).toBe('succeeded');
    expect(state.error).toBeNull();
  });

  it('debe actualizar la lista de productos', () => {
    const newProducts = [
      {
        id: 100,
        name: 'Nuevo Labial',
        price: 200,
        category: 'Labiales',
      },
    ];

    const state = productsReducer(
      undefined,
      setProducts(newProducts)
    );

    expect(state.items).toEqual(newProducts);
    expect(state.items).toHaveLength(1);
  });

  it('debe permitir actualizar el catálogo con una lista vacía', () => {
    const state = productsReducer(
      undefined,
      setProducts([])
    );

    expect(state.items).toEqual([]);
    expect(state.items).toHaveLength(0);
  });

});
