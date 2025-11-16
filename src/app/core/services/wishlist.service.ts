import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Product } from './products.service';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private http = inject(HttpClient);
  private readonly API_URL = '/api/wishlist';

  private wishlistSubject = new BehaviorSubject<Product[]>([]);
  public wishlist$ = this.wishlistSubject.asObservable();

  constructor() {
    this.loadWishlist();
  }

  loadWishlist(): void {
    this.getWishlist().subscribe();
  }

  getWishlist(): Observable<Product[]> {
    return this.http.get<Product[]>(this.API_URL).pipe(
      tap(products => this.wishlistSubject.next(products))
    );
  }

  addToWishlist(productId: string): Observable<Product[]> {
    return this.http.post<Product[]>(this.API_URL, { productId }).pipe(
      tap(products => this.wishlistSubject.next(products))
    );
  }

  removeFromWishlist(productId: string): Observable<Product[]> {
    return this.http.delete<Product[]>(`${this.API_URL}/${productId}`).pipe(
      tap(products => this.wishlistSubject.next(products))
    );
  }

  isInWishlist(productId: string): boolean {
    return this.wishlistSubject.value.some(p => p.id === productId);
  }
}
