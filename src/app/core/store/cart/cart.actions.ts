import { createAction, props } from '@ngrx/store';
import { CartItem, Cart } from '../../services/cart.service';

export const loadCart = createAction('[Cart] Load Cart');

export const loadCartSuccess = createAction(
  '[Cart] Load Cart Success',
  props<{ cart: Cart }>()
);

export const addToCart = createAction(
  '[Cart] Add To Cart',
  props<{ productId: string; quantity: number; size?: string; color?: string }>()
);

export const addToCartSuccess = createAction(
  '[Cart] Add To Cart Success',
  props<{ cart: Cart }>()
);

export const updateCartItem = createAction(
  '[Cart] Update Cart Item',
  props<{ itemId: string; quantity: number }>()
);

export const updateCartItemSuccess = createAction(
  '[Cart] Update Cart Item Success',
  props<{ cart: Cart }>()
);

export const removeFromCart = createAction(
  '[Cart] Remove From Cart',
  props<{ itemId: string }>()
);

export const removeFromCartSuccess = createAction(
  '[Cart] Remove From Cart Success',
  props<{ cart: Cart }>()
);

export const clearCart = createAction('[Cart] Clear Cart');

export const clearCartSuccess = createAction('[Cart] Clear Cart Success');

