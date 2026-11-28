
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import ProductCard from '../components/ProductCard/ProductCard';
import renderWithProviders from '../test-utils/renderWithProviders';

const product = {
  id: 1,
  name: 'Labial Rosa',
  description: 'Labial hidratante de larga duración',
  category: 'Labiales',
  price: 150,
  stock: 10,
  quantity: 1,
  image: '/images/labial.png',
};

describe('Pruebas del componente ProductCard', () => {

  it('debe mostrar el nombre del producto', () => {
    renderWithProviders(<ProductCard product={product} />);

    expect(screen.getByText('Labial Rosa')).toBeInTheDocument();
  });

  it('debe mostrar la categoría y descripción', () => {
    renderWithProviders(<ProductCard product={product} />);

    expect(screen.getByText('Labiales')).toBeInTheDocument();

    expect(
      screen.getByText('Labial hidratante de larga duración')
    ).toBeInTheDocument();
  });

  it('debe mostrar el precio en pesos mexicanos', () => {
    renderWithProviders(<ProductCard product={product} />);

    expect(screen.getByText('$150.00')).toBeInTheDocument();
  });

  it('debe mostrar la imagen con el nombre del producto como texto alternativo', () => {
    renderWithProviders(<ProductCard product={product} />);

    expect(screen.getByAltText('Labial Rosa')).toHaveAttribute(
      'src',
      '/images/labial.png'
    );
  });

  it('debe agregar el producto al carrito al hacer clic', async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
      <ProductCard product={product} />
    );

    await user.click(
      screen.getByRole('button', { name: 'Agregar al carrito' })
    );

    const cartItems = store.getState().cart.items;

    expect(cartItems).toHaveLength(1);
    expect(cartItems[0].id).toBe(1);
    expect(cartItems[0].name).toBe('Labial Rosa');
  });

  it('debe deshabilitar el botón cuando el producto está agotado', () => {
    const unavailableProduct = {
      ...product,
      stock: 0,
    };

    renderWithProviders(
      <ProductCard product={unavailableProduct} />
    );

    expect(
      screen.getByRole('button', { name: 'Producto agotado' })
    ).toBeDisabled();
  });

});
