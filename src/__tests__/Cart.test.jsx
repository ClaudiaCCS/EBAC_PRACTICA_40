
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';

import Cart from '../pages/Cart/Cart';
import renderWithProviders from '../test-utils/renderWithProviders';

describe('Pruebas del componente Cart', () => {

  it('debe mostrar el título del carrito', () => {
    renderWithProviders(<Cart />);

    expect(
      screen.getByText('Mi carrito de compras')
    ).toBeInTheDocument();
  });

  it('debe mostrar un mensaje cuando el carrito está vacío', () => {
    renderWithProviders(<Cart />);

    expect(
      screen.getByText(/Tu carrito está vacío/i)
    ).toBeInTheDocument();
  });

  it('debe mostrar los productos agregados al carrito', () => {
    const product = {
      id: 1,
      name: 'Labial Rosa',
      price: 150,
      quantity: 2,
      stock: 10,
      image: '/images/labial.png',
    };

    const initialState = {
      cart: {
        items: [product],
      },
    };

    renderWithProviders(<Cart />, { initialState });

    expect(
      screen.getByText('Labial Rosa')
    ).toBeInTheDocument();

    expect(
      screen.getByText('2', { exact: true })
    ).toBeInTheDocument();
  });

  it('debe mostrar el botón para finalizar la compra', () => {
    const product = {
      id: 1,
      name: 'Labial Rosa',
      price: 150,
      quantity: 1,
      stock: 10,
      image: '/images/labial.png',
    };

    const initialState = {
      cart: {
        items: [product],
      },
    };

    renderWithProviders(<Cart />, { initialState });

    expect(
      screen.getByRole('link', { name: /FINALIZAR COMPRA/i })
    ).toHaveAttribute('href', '/checkout');
  });

});
