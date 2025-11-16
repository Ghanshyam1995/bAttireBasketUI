import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { STATIC_PRODUCTS, STATIC_CATEGORIES } from '../data/static-data';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  categoryId: string;
  brand?: string;
  size?: string[];
  color?: string[];
  inStock: boolean;
  rating?: number;
  reviewCount?: number;
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  brand?: string;
  size?: string;
  color?: string;
  sortBy?: 'price-asc' | 'price-desc' | 'name' | 'rating' | 'newest';
  onSale?: boolean;
  page?: number;
  limit?: number;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private http = inject(HttpClient);
  private readonly API_URL = '/api/products';

  getProducts(filters?: ProductFilters): Observable<ProductsResponse> {
    // Use static data for now - commented out API call
    let products = [...STATIC_PRODUCTS];

    // Apply filters
    if (filters) {
      if (filters.category) {
        products = products.filter(p => p.categoryId === filters.category || p.category.toLowerCase().includes(filters.category!.toLowerCase()));
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        products = products.filter(p => 
          p.name.toLowerCase().includes(searchLower) || 
          p.description.toLowerCase().includes(searchLower) ||
          p.category.toLowerCase().includes(searchLower)
        );
      }
      if (filters.minPrice) {
        products = products.filter(p => p.price >= filters.minPrice!);
      }
      if (filters.maxPrice) {
        products = products.filter(p => p.price <= filters.maxPrice!);
      }
      if (filters.brand) {
        products = products.filter(p => p.brand?.toLowerCase().includes(filters.brand!.toLowerCase()));
      }
      if (filters.size) {
        products = products.filter(p => p.size?.includes(filters.size!));
      }
      if (filters.color) {
        products = products.filter(p => p.color?.includes(filters.color!));
      }

      // Sort
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'price-asc':
            products.sort((a, b) => a.price - b.price);
            break;
          case 'price-desc':
            products.sort((a, b) => b.price - a.price);
            break;
          case 'name':
            products.sort((a, b) => a.name.localeCompare(b.name));
            break;
          case 'rating':
            products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            break;
          case 'newest':
          default:
            products.sort((a, b) => b.id.localeCompare(a.id));
            break;
        }
      }

      // Pagination
      const page = filters.page || 1;
      const limit = filters.limit || 12;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedProducts = products.slice(startIndex, endIndex);

      return of({
        products: paginatedProducts,
        total: products.length,
        page: page,
        limit: limit
      }).pipe(delay(300));
    }

    return of({
      products: products.slice(0, filters!.limit || 12),
      total: products.length,
      page: filters!.page || 1,
      limit: filters!.limit || 12
    }).pipe(delay(300));

    // API call commented out
    // let params = new HttpParams();
    // if (filters) {
    //   Object.keys(filters).forEach(key => {
    //     const value = filters[key as keyof ProductFilters];
    //     if (value !== undefined && value !== null && value !== '') {
    //       params = params.set(key, value.toString());
    //     }
    //   });
    // }
    // return this.http.get<ProductsResponse>(this.API_URL, { params });
  }

  getProductById(id: string): Observable<Product> {
    // Use static data for now - commented out API call
    const product = STATIC_PRODUCTS.find(p => p.id === id);
    if (product) {
      return of(product).pipe(delay(200));
    }
    throw new Error('Product not found');
    // return this.http.get<Product>(`${this.API_URL}/${id}`);
  }

  getCategories(): Observable<{ id: string; name: string; image?: string; subcategories?: { id: string; name: string }[] }[]> {
    // Use static data for now - commented out API call
    return of(STATIC_CATEGORIES).pipe(delay(200));
    // return this.http.get<{ id: string; name: string; image?: string; subcategories?: { id: string; name: string }[] }[]>('/api/categories');
  }

  searchProducts(query: string): Observable<Product[]> {
    // Use static data for now - commented out API call
    const searchLower = query.toLowerCase();
    const filtered = STATIC_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchLower) || 
      p.description.toLowerCase().includes(searchLower)
    );
    return of(filtered).pipe(delay(200));
    // return this.http.get<Product[]>(`${this.API_URL}/search`, {
    //   params: new HttpParams().set('q', query)
    // });
  }

  getRecentlyViewed(): Observable<Product[]> {
    // Use static data for now - commented out API call
    return of(STATIC_PRODUCTS.slice(0, 4)).pipe(delay(200));
    // return this.http.get<Product[]>('/api/products/recently-viewed');
  }
}
