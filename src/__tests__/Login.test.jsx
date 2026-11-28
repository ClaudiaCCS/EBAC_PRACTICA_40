
import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Login from '../pages/Login/Login';
import renderWithProviders from '../test-utils/renderWithProviders';

const registeredUser = {
  name: 'Claudia',
  lastName: 'Cardoso',
  email: 'claudia@glossweb.com',
  password: '123456',
};

const initialState = {
  users: {
    registeredUsers: [registeredUser],
    currentUser: null,
    isAuthenticated: false,
  },
  cart: {
    items: [],
  },
  products: {
    items: [],
  },
};

describe('Pruebas del componente Login', () => {

  it('debe mostrar el título y subtítulo del inicio de sesión', () => {
    renderWithProviders(<Login />, { initialState });

    expect(
      screen.getByText('Bienvenida de nuevo')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Inicia sesión y disfruta de GlossWeb.')
    ).toBeInTheDocument();
  });

  it('debe mostrar los campos de correo y contraseña', () => {
    renderWithProviders(<Login />, { initialState });

    expect(
      screen.getByLabelText('Correo electrónico')
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText('Contraseña')
    ).toBeInTheDocument();
  });

  it('debe mostrar un enlace para registrarse', () => {
    renderWithProviders(<Login />, { initialState });

    expect(
      screen.getByRole('link', { name: 'Regístrate' })
    ).toHaveAttribute('href', '/register');
  });

  it('debe mostrar un mensaje cuando las credenciales son incorrectas', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Login />, { initialState });

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      'incorrecto@correo.com'
    );

    await user.type(
      screen.getByLabelText('Contraseña'),
      '000000'
    );

    await user.click(
      screen.getByRole('button', { name: 'INICIAR SESIÓN' })
    );

    expect(
      screen.getByText('Correo electrónico o contraseña incorrectos.')
    ).toBeInTheDocument();
  });

  it('debe iniciar sesión correctamente con credenciales válidas', async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
      <Login />,
      { initialState }
    );

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      'claudia@glossweb.com'
    );

    await user.type(
      screen.getByLabelText('Contraseña'),
      '123456'
    );

    await user.click(
      screen.getByRole('button', { name: 'INICIAR SESIÓN' })
    );

    expect(
      screen.getByText('¡Bienvenida, Claudia!')
    ).toBeInTheDocument();

    expect(store.getState().users.isAuthenticated).toBe(true);

    expect(store.getState().users.currentUser.email).toBe(
      'claudia@glossweb.com'
    );
  });

  it('debe aceptar el correo sin distinguir mayúsculas y espacios exteriores', async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
      <Login />,
      { initialState }
    );

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      '  CLAUDIA@GLOSSWEB.COM  '
    );

    await user.type(
      screen.getByLabelText('Contraseña'),
      '123456'
    );

    await user.click(
      screen.getByRole('button', { name: 'INICIAR SESIÓN' })
    );

    expect(store.getState().users.isAuthenticated).toBe(true);
  });

});
