
import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';

import Header from '../components/Header/Header';
import renderWithProviders from '../test-utils/renderWithProviders';

describe('Pruebas del componente Header', () => {

  it('debe mostrar el logotipo de GlossWeb', () => {
    renderWithProviders(<Header />);

    expect(
      screen.getByAltText('GlossWeb')
    ).toBeInTheDocument();
  });

  it('debe mostrar las opciones de navegación', () => {
    renderWithProviders(<Header />);

    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(screen.getByText('Nosotros')).toBeInTheDocument();
    expect(screen.getByText('Contacto')).toBeInTheDocument();
  });

  it('debe mostrar el enlace al carrito', () => {
    renderWithProviders(<Header />);

    expect(
      screen.getByRole('link', { name: 'Ir al carrito' })
    ).toBeInTheDocument();
  });

});
