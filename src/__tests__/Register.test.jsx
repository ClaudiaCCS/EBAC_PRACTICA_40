
import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Register from '../pages/Register/Register';
import renderWithProviders from '../test-utils/renderWithProviders';

const existingUser = {
  name: 'Claudia',
  lastName: 'Cardoso',
  email: 'claudia@glossweb.com',
  password: '12345678',
};

const initialState = {
  users: {
    registeredUsers: [existingUser],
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

describe('Pruebas del componente Register', () => {

  it('debe mostrar el título y subtítulo del registro', () => {
    renderWithProviders(<Register />, { initialState });

    expect(
      screen.getByText('Crear una cuenta')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Únete a GlossWeb y descubre tu belleza.')
    ).toBeInTheDocument();
  });

  it('debe mostrar todos los campos del formulario', () => {
    renderWithProviders(<Register />, { initialState });

    expect(screen.getByLabelText('Nombre')).toBeInTheDocument();
    expect(screen.getByLabelText('Apellido')).toBeInTheDocument();

    expect(
      screen.getByLabelText('Correo electrónico')
    ).toBeInTheDocument();

    expect(screen.getByLabelText('Contraseña')).toBeInTheDocument();
  });

  it('debe mostrar el enlace para iniciar sesión', () => {
    renderWithProviders(<Register />, { initialState });

    expect(
      screen.getByRole('link', { name: 'Inicia sesión' })
    ).toHaveAttribute('href', '/login');
  });

  it('debe registrar correctamente un nuevo usuario', async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
      <Register />,
      {
        initialState: {
          ...initialState,
          users: {
            ...initialState.users,
            registeredUsers: [],
          },
        },
      }
    );

    await user.type(screen.getByLabelText('Nombre'), 'María');
    await user.type(screen.getByLabelText('Apellido'), 'López');

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      'maria@glossweb.com'
    );

    await user.type(
      screen.getByLabelText('Contraseña'),
      '12345678'
    );

    await user.click(
      screen.getByRole('button', { name: 'CREAR CUENTA' })
    );

    expect(
      screen.getByText('¡Tu cuenta ha sido creada correctamente!')
    ).toBeInTheDocument();

    expect(store.getState().users.registeredUsers).toHaveLength(1);

    expect(
      store.getState().users.registeredUsers[0].email
    ).toBe('maria@glossweb.com');
  });

  it('debe impedir el registro de un correo ya existente', async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
      <Register />,
      { initialState }
    );

    await user.type(screen.getByLabelText('Nombre'), 'Claudia');
    await user.type(screen.getByLabelText('Apellido'), 'Cardoso');

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      'claudia@glossweb.com'
    );

    await user.type(
      screen.getByLabelText('Contraseña'),
      '12345678'
    );

    await user.click(
      screen.getByRole('button', { name: 'CREAR CUENTA' })
    );

    expect(
      screen.getByText('Este correo electrónico ya está registrado.')
    ).toBeInTheDocument();

    expect(store.getState().users.registeredUsers).toHaveLength(1);
  });

  
it('debe impedir el registro con una contraseña menor a 8 caracteres', async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
        <Register />,
        {
        initialState: {
            ...initialState,
            users: {
            ...initialState.users,
            registeredUsers: [],
            },
        },
        }
    );

    await user.type(screen.getByLabelText('Nombre'), 'Pedro');
    await user.type(screen.getByLabelText('Apellido'), 'García');

    await user.type(
        screen.getByLabelText('Correo electrónico'),
        'pedro@glossweb.com'
    );

    await user.type(
        screen.getByLabelText('Contraseña'),
        '1234567'
    );

    const form = screen.getByRole('button', {
        name: 'CREAR CUENTA',
    }).closest('form');

    fireEvent.submit(form);

    expect(
        screen.getByText(
        'La contraseña debe tener al menos 8 caracteres.'
        )
    ).toBeInTheDocument();

    expect(store.getState().users.registeredUsers).toHaveLength(0);
    });


});
