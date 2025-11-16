import { createAction, props } from '@ngrx/store';
import { User } from '../../services/auth.service';

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ user: User; token: string }>()
);

export const logout = createAction('[Auth] Logout');

export const loadUser = createAction('[Auth] Load User');

export const setUser = createAction(
  '[Auth] Set User',
  props<{ user: User | null }>()
);

