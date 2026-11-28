
import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Home from '../pages/Home/Home';
import renderWithProviders from '../test-utils/renderWithProviders';

vi.mock('../components/HeroBanner/HeroBanner', () => ({
  default: () => <div data-testid="hero-banner">Hero Banner</div>,
}));

vi.mock('../components/ProductCard/ProductCard', () => ({
  default: ({ product }) => (
    <article>{product.name}</article>
  ),
}));

const products = [
  {
    id: 1,
    name: 'Labial Rosa',
    description: 'Labial hidratante de larga duración',
    category: 'Labiales',
    price: 150,
    stock: 10,
    image: '/images/labial.png',
  },
  {
    id: 2,
    name: 'Base Líquida',
    description: 'Base de maquillaje acabado natural',
    category: 'Rostro',
    price: 300,
    stock: 8,
    image: '/images/base.png',
  },
  {
    id: 3,
    name: 'Labial Rojo',
    description: 'Color intenso y acabado mate',
    category: 'Labiales',
    price: 180,
    stock: 5,
    image: '/images/labial-rojo.png',
  },
];

const initialState = {
  products: {
    items: products,
  },
};

describe('Pruebas del componente Home', () => {

  it('debe mostrar el banner y el título del catálogo', () => {
    renderWithProviders(<Home />, { initialState });

    expect(screen.getByTestId('hero-banner')).toBeInTheDocument();

    expect(
      screen.getByText('Nuestra colección de belleza')
    ).toBeInTheDocument();
  });

  it('debe mostrar todos los productos', () => {
    renderWithProviders(<Home />, { initialState });

    expect(screen.getByText('Labial Rosa')).toBeInTheDocument();
    expect(screen.getByText('Base Líquida')).toBeInTheDocument();
    expect(screen.getByText('Labial Rojo')).toBeInTheDocument();

    expect(
      screen.getByText('Mostrando 3 de 3 productos')
    ).toBeInTheDocument();
  });

  it('debe buscar productos por nombre', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Home />, { initialState });

    const searchInput = screen.getByRole('searchbox', {
      name: 'Buscar productos',
    });

    await user.type(searchInput, 'Labial Rosa');

    expect(screen.getByText('Labial Rosa')).toBeInTheDocument();
    expect(screen.queryByText('Base Líquida')).not.toBeInTheDocument();

    expect(
      screen.getByText('Mostrando 1 de 3 productos')
    ).toBeInTheDocument();
  });

  it('debe buscar productos por descripción', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Home />, { initialState });

    const searchInput = screen.getByRole('searchbox', {
      name: 'Buscar productos',
    });

    await user.type(searchInput, 'acabado natural');

    expect(screen.getByText('Base Líquida')).toBeInTheDocument();
    expect(screen.queryByText('Labial Rosa')).not.toBeInTheDocument();
  });

  it('debe filtrar productos por categoría', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Home />, { initialState });

    const categorySelect = screen.getByRole('combobox', {
      name: 'Filtrar por categoría',
    });

    await user.selectOptions(categorySelect, 'Labiales');

    expect(screen.getByText('Labial Rosa')).toBeInTheDocument();
    expect(screen.getByText('Labial Rojo')).toBeInTheDocument();
    expect(screen.queryByText('Base Líquida')).not.toBeInTheDocument();

    expect(
      screen.getByText('Mostrando 2 de 3 productos')
    ).toBeInTheDocument();
  });

  it('debe mostrar un mensaje cuando no hay resultados', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Home />, { initialState });

    const searchInput = screen.getByRole('searchbox', {
      name: 'Buscar productos',
    });

    await user.type(searchInput, 'Producto inexistente');

    expect(
      screen.getByText('No encontramos productos')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Mostrando 0 de 3 productos')
    ).toBeInTheDocument();
  });

});
