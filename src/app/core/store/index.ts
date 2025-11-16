import { ActionReducerMap } from '@ngrx/store';
import { authReducer, AuthState } from './auth/auth.reducer';
import { cartReducer, CartState } from './cart/cart.reducer';

export interface AppState {
  auth: AuthState;
  cart: CartState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  cart: cartReducer
};

