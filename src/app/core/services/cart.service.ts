import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface CartItem {
  id: string;
  productId: string;
  product: any; // Product interface
  quantity: number;
  size?: string;
  color?: string;
  price: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpClient);
  private readonly API_URL = '/api/cart';

  private cartSubject = new BehaviorSubject<Cart | null>(null);
  public cart$ = this.cartSubject.asObservable();

  private itemCountSubject = new BehaviorSubject<number>(0);
  public itemCount$ = this.itemCountSubject.asObservable();

  constructor() {
    this.loadCart();
  }

  loadCart(): void {
    this.getCart().subscribe();
  }

  getCart(): Observable<Cart> {
    return this.http.get<Cart>(this.API_URL).pipe(
      tap(cart => {
        this.cartSubject.next(cart);
        const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
        this.itemCountSubject.next(itemCount);
      })
    );
  }

  addToCart(productId: string, quantity: number = 1, size?: string, color?: string): Observable<Cart> {
    return this.http.post<Cart>(this.API_URL, {
      productId,
      quantity,
      size,
      color
    }).pipe(
      tap(cart => {
        this.cartSubject.next(cart);
        const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
        this.itemCountSubject.next(itemCount);
      })
    );
  }

  updateCartItem(itemId: string, quantity: number): Observable<Cart> {
    return this.http.put<Cart>(`${this.API_URL}/items/${itemId}`, { quantity }).pipe(
      tap(cart => {
        this.cartSubject.next(cart);
        const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
        this.itemCountSubject.next(itemCount);
      })
    );
  }

  removeFromCart(itemId: string): Observable<Cart> {
    return this.http.delete<Cart>(`${this.API_URL}/items/${itemId}`).pipe(
      tap(cart => {
        this.cartSubject.next(cart);
        const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
        this.itemCountSubject.next(itemCount);
      })
    );
  }

  clearCart(): Observable<void> {
    return this.http.delete<void>(this.API_URL).pipe(
      tap(() => {
        this.cartSubject.next(null);
        this.itemCountSubject.next(0);
      })
    );
  }
}
