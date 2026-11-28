
import { describe, it, expect } from 'vitest';

import cartReducer, {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from '../redux/slices/cartSlice';

const product = {
  id: 1,
  name: 'Labial Rosa',
  price: 150,
  stock: 5,
  quantity: 1,
};

describe('Pruebas del cartSlice', () => {

  it('debe iniciar con un carrito vacío', () => {
    const state = cartReducer(undefined, { type: 'unknown' });

    expect(state.items).toEqual([]);
  });

  it('debe agregar un producto nuevo al carrito', () => {
    const state = cartReducer(
      undefined,
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it('debe incrementar la cantidad si el producto ya existe', () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }],
    };

    const state = cartReducer(
      initialState,
      addToCart(product)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it('no debe superar el stock disponible al agregar un producto existente', () => {
    const initialState = {
      items: [{ ...product, quantity: 5 }],
    };

    const state = cartReducer(
      initialState,
      addToCart(product)
    );

    expect(state.items[0].quantity).toBe(5);
  });

  it('no debe agregar un producto nuevo cuando está agotado', () => {
    const unavailableProduct = {
      ...product,
      stock: 0,
    };

    const state = cartReducer(
      undefined,
      addToCart(unavailableProduct)
    );

    expect(state.items).toHaveLength(0);
  });

  it('debe eliminar un producto del carrito', () => {
    const initialState = {
      items: [
        { ...product },
        { ...product, id: 2, name: 'Base Líquida' },
      ],
    };

    const state = cartReducer(
      initialState,
      removeFromCart(1)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe(2);
  });

  it('debe incrementar la cantidad de un producto', () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }],
    };

    const state = cartReducer(
      initialState,
      increaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it('no debe incrementar la cantidad si alcanza el stock máximo', () => {
    const initialState = {
      items: [{ ...product, quantity: 5 }],
    };

    const state = cartReducer(
      initialState,
      increaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(5);
  });

  it('no debe incrementar la cantidad de un producto inexistente', () => {
    const initialState = {
      items: [{ ...product }],
    };

    const state = cartReducer(
      initialState,
      increaseQuantity(99)
    );

    expect(state.items[0].quantity).toBe(1);
  });

  it('debe disminuir la cantidad de un producto', () => {
    const initialState = {
      items: [{ ...product, quantity: 2 }],
    };

    const state = cartReducer(
      initialState,
      decreaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(1);
  });

  it('no debe disminuir la cantidad por debajo de uno', () => {
    const initialState = {
      items: [{ ...product, quantity: 1 }],
    };

    const state = cartReducer(
      initialState,
      decreaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(1);
  });

  it('no debe disminuir la cantidad de un producto inexistente', () => {
    const initialState = {
      items: [{ ...product }],
    };

    const state = cartReducer(
      initialState,
      decreaseQuantity(99)
    );

    expect(state.items[0].quantity).toBe(1);
  });

  it('debe vaciar completamente el carrito', () => {
    const initialState = {
      items: [
        { ...product },
        { ...product, id: 2 },
      ],
    };

    const state = cartReducer(
      initialState,
      clearCart()
    );

    expect(state.items).toEqual([]);
  });

});
