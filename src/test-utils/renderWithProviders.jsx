
import { render } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import { MemoryRouter } from 'react-router-dom';

import productsReducer from '../redux/slices/productsSlice';
import cartReducer from '../redux/slices/cartSlice';
import usersReducer from '../redux/slices/usersSlice';

import theme from '../styles/theme';
import GlobalStyles from '../styles/GlobalStyles';

const renderWithProviders = (ui, { initialState, ...options } = {}) => {

  const testStore = configureStore({
    reducer: {
      products: productsReducer,
      cart: cartReducer,
      users: usersReducer,
    },
    preloadedState: initialState,
  });

  const result = render (
    <Provider store={testStore}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <MemoryRouter>
          {ui}
        </MemoryRouter>
      </ThemeProvider>
    </Provider>,
    options
  );
  return {
  ...result,
  store: testStore,
};
};

export default renderWithProviders;

