import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './products.service';

export interface HeroSlide {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  buttonText?: string;
}

export interface SpecialDeal {
  id: string;
  title: string;
  description?: string;
  discount: number;
  image: string;
  link?: string;
  validUntil?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  image?: string;
  productId?: string;
}

export interface DashboardConfig {
  heroSlider: HeroSlide[];
  specialDeals: SpecialDeal[];
  featuredProducts: Product[];
  recentlyViewed: Product[];
  testimonials: Testimonial[];
  sections: {
    heroSlider?: boolean;
    specialDeals?: boolean;
    featuredProducts?: boolean;
    recentlyViewed?: boolean;
    testimonials?: boolean;
  };
  layout: {
    featuredProductsRows?: number;
    recentlyViewedRows?: number;
    testimonialsRows?: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private http = inject(HttpClient);
  private readonly API_URL = '/api/dashboard';

  getDashboardConfig(): Observable<DashboardConfig> {
    return this.http.get<DashboardConfig>(this.API_URL);
  }

  getHeroSlider(): Observable<HeroSlide[]> {
    return this.http.get<HeroSlide[]>(`${this.API_URL}/hero-slider`);
  }

  getSpecialDeals(): Observable<SpecialDeal[]> {
    return this.http.get<SpecialDeal[]>(`${this.API_URL}/special-deals`);
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.API_URL}/featured-products`);
  }

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.API_URL}/testimonials`);
  }
}
