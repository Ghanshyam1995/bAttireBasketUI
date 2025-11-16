import { createReducer, on } from '@ngrx/store';
import { Cart } from '../../services/cart.service';
import * as CartActions from './cart.actions';

export interface CartState {
  cart: Cart | null;
  loading: boolean;
  error: string | null;
}

export const initialState: CartState = {
  cart: null,
  loading: false,
  error: null
};

export const cartReducer = createReducer(
  initialState,
  on(CartActions.loadCart, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(CartActions.loadCartSuccess, (state, { cart }) => ({
    ...state,
    cart,
    loading: false,
    error: null
  })),
  on(CartActions.addToCart, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(CartActions.addToCartSuccess, (state, { cart }) => ({
    ...state,
    cart,
    loading: false,
    error: null
  })),
  on(CartActions.updateCartItemSuccess, (state, { cart }) => ({
    ...state,
    cart,
    loading: false,
    error: null
  })),
  on(CartActions.removeFromCartSuccess, (state, { cart }) => ({
    ...state,
    cart,
    loading: false,
    error: null
  })),
  on(CartActions.clearCartSuccess, (state) => ({
    ...state,
    cart: null,
    loading: false,
    error: null
  }))
);

