import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { ProductsService } from '../../core/services/products.service';
import { RouteEncryptionService } from '../../core/services/route-encryption.service';
import { LoginModalComponent } from '../login-modal/login-modal.component';
import { DealsBannerComponent } from '../deals-banner/deals-banner.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, LoginModalComponent, DealsBannerComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  private authService = inject(AuthService);
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);
  private productsService = inject(ProductsService);
  private routeEncryption = inject(RouteEncryptionService);
  private router = inject(Router);

  user$ = this.authService.user$;
  cartItemCount$ = this.cartService.itemCount$;
  categories: { id: string; name: string; image?: string; subcategories?: { id: string; name: string }[] }[] = [];
  searchQuery = '';
  isSearchOpen = false;
  isSearchFocused = false;
  showLoginModal = false;
  hoveredCategory: string | null = null;
  searchHistory: string[] = [];
  isMobileMenuOpen = false;
  mobileHoveredCategory: string | null = null;
  private readonly SEARCH_HISTORY_KEY = 'search_history';

  ngOnInit(): void {
    this.loadCategories();
    this.loadSearchHistory();
  }
  
  loadSearchHistory(): void {
    const history = localStorage.getItem(this.SEARCH_HISTORY_KEY);
    if (history) {
      this.searchHistory = JSON.parse(history);
    }
  }
  
  saveSearchHistory(query: string): void {
    if (!query.trim()) return;
    
    // Remove if already exists
    this.searchHistory = this.searchHistory.filter(q => q.toLowerCase() !== query.toLowerCase());
    // Add to beginning
    this.searchHistory.unshift(query.trim());
    // Keep only last 5 searches
    this.searchHistory = this.searchHistory.slice(0, 5);
    // Save to localStorage
    localStorage.setItem(this.SEARCH_HISTORY_KEY, JSON.stringify(this.searchHistory));
  }
  
  clearSearchHistory(): void {
    this.searchHistory = [];
    localStorage.removeItem(this.SEARCH_HISTORY_KEY);
  }
  
  selectSearchHistoryItem(query: string): void {
    this.searchQuery = query;
    this.onSearch();
  }
  
  onSearchFocus(): void {
    this.isSearchFocused = true;
  }
  
  onSearchBlur(): void {
    // Delay to allow click on history items
    setTimeout(() => {
      this.isSearchFocused = false;
    }, 200);
  }

  loadCategories(): void {
    // Use static categories with subcategories
    this.productsService.getCategories().subscribe({
      next: (categories) => {
        // Filter to only show main categories with subcategories
        this.categories = categories.filter(cat => cat.subcategories && cat.subcategories.length > 0);
      },
      error: (err) => {
        console.error('Error loading categories:', err);
        // Fallback to static categories
        this.categories = [
          { 
            id: 'boys', 
            name: 'Boys Collection', 
            image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=200&h=200&fit=crop',
            subcategories: [
              { id: 'boys-tshirts', name: 'T-Shirts' },
              { id: 'boys-pants', name: 'Pants' },
              { id: 'boys-hoodies', name: 'Hoodies' },
              { id: 'boys-shorts', name: 'Shorts' }
            ]
          },
          { 
            id: 'girls', 
            name: 'Girls Collection', 
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop',
            subcategories: [
              { id: 'girls-dresses', name: 'Dresses' },
              { id: 'girls-skirts', name: 'Skirts' },
              { id: 'girls-tops', name: 'Tops' },
              { id: 'girls-leggings', name: 'Leggings' }
            ]
          }
        ];
      }
    });
  }

  onCategoryClick(categoryId: string): void {
    const encryptedParams = this.routeEncryption.encryptQueryParams({ category: categoryId });
    this.router.navigate(['/products'], { queryParams: encryptedParams });
  }

  getEncryptedCategoryParams(categoryId: string): { [key: string]: string } {
    return this.routeEncryption.encryptQueryParams({ category: categoryId });
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.saveSearchHistory(this.searchQuery.trim());
      const encryptedParams = this.routeEncryption.encryptQueryParams({ search: this.searchQuery.trim() });
      this.router.navigate(['/products'], { queryParams: encryptedParams });
      this.isSearchOpen = false;
      this.isSearchFocused = false;
    }
  }

  logout(): void {
    this.authService.logout();
  }

  toggleSearch(): void {
    this.isSearchOpen = !this.isSearchOpen;
  }

  openLoginModal(): void {
    this.showLoginModal = true;
  }

  closeLoginModal(): void {
    this.showLoginModal = false;
  }

  onSwitchToSignup(): void {
    this.showLoginModal = false;
    this.router.navigate(['/signup']);
  }

  setHoveredCategory(categoryId: string | null): void {
    this.hoveredCategory = categoryId;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  setMobileHoveredCategory(categoryId: string | null): void {
    this.mobileHoveredCategory = categoryId;
  }
}
