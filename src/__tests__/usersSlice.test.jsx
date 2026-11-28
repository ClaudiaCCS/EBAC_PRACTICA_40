
import { describe, it, expect, beforeEach } from 'vitest';

import usersReducer, {
  registerUser,
  loginUser,
  logoutUser,
} from '../redux/slices/usersSlice';

describe('Pruebas del usersSlice', () => {

  beforeEach(() => {
    localStorage.clear();
  });

  it('debe inicializar con una lista de usuarios vacía', () => {
    const state = usersReducer(undefined, {
      type: 'unknown',
    });

    expect(state.registeredUsers).toEqual([]);
    expect(state.currentUser).toBeNull();
    expect(state.isAuthenticated).toBe(false);
  });

  it('debe registrar un nuevo usuario y guardarlo en localStorage', () => {
    const newUser = {
      name: 'María',
      lastName: 'López',
      email: 'maria@glossweb.com',
      password: '12345678',
    };

    const state = usersReducer(
      undefined,
      registerUser(newUser)
    );

    expect(state.registeredUsers).toHaveLength(1);
    expect(state.registeredUsers[0]).toEqual(newUser);

    expect(
      JSON.parse(localStorage.getItem('glosswebUsers'))
    ).toEqual([newUser]);
  });

  it('debe iniciar sesión y guardar al usuario actual', () => {
    const user = {
      name: 'María',
      lastName: 'López',
      email: 'maria@glossweb.com',
    };

    const state = usersReducer(
      undefined,
      loginUser(user)
    );

    expect(state.currentUser).toEqual(user);
    expect(state.isAuthenticated).toBe(true);

    expect(
      JSON.parse(localStorage.getItem('glosswebUser'))
    ).toEqual(user);
  });

  it('debe cerrar sesión y eliminar el usuario de localStorage', () => {
    const initialState = {
      registeredUsers: [],
      currentUser: {
        name: 'María',
        email: 'maria@glossweb.com',
      },
      isAuthenticated: true,
    };

    localStorage.setItem(
      'glosswebUser',
      JSON.stringify(initialState.currentUser)
    );

    const state = usersReducer(
      initialState,
      logoutUser()
    );

    expect(state.currentUser).toBeNull();
    expect(state.isAuthenticated).toBe(false);

    expect(localStorage.getItem('glosswebUser')).toBeNull();
  });

  it('debe conservar los usuarios registrados al cerrar sesión', () => {
    const registeredUser = {
      name: 'María',
      email: 'maria@glossweb.com',
    };

    const initialState = {
      registeredUsers: [registeredUser],
      currentUser: registeredUser,
      isAuthenticated: true,
    };

    const state = usersReducer(
      initialState,
      logoutUser()
    );

    expect(state.registeredUsers).toEqual([registeredUser]);
  });

});
