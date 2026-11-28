
import { createSlice } from '@reduxjs/toolkit';
import productsData from '../../data/products.json';

const initialState = {
  items: productsData,
  status: 'succeeded',
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const { setProducts } = productsSlice.actions;

export default productsSlice.reducer;
