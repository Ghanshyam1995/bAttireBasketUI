import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { SkeletonLoaderComponent } from '../../shared/skeleton-loader/skeleton-loader.component';
import { QuickViewComponent } from '../../shared/quick-view/quick-view.component';
import { ProductsService, ProductFilters, Product } from '../../core/services/products.service';
import { RouteEncryptionService } from '../../core/services/route-encryption.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    HeaderComponent,
    FooterComponent,
    ProductCardComponent,
    SkeletonLoaderComponent,
    QuickViewComponent
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productsService = inject(ProductsService);
  private routeEncryption = inject(RouteEncryptionService);
  private scrollHandler = () => this.onScroll();

  products: Product[] = [];
  categories: { id: string; name: string; image?: string }[] = [];
  isLoading = true;
  totalProducts = 0;
  currentPage = 1;
  pageSize = 12;

  filters: ProductFilters = {
    page: 1,
    limit: 12
  };

  searchQuery = '';
  selectedCategory = '';
  minPrice = 0;
  maxPrice = 10000;
  sortBy: 'price-asc' | 'price-desc' | 'name' | 'rating' | 'newest' = 'newest';
  quickViewProduct: Product | null = null;
  isQuickViewOpen = false;
  viewType: 'grid' | 'grid-2' = 'grid';
  selectedColors: string[] = [];
  selectedSizes: string[] = [];
  selectedRating = 0;
  isLoadingMore = false;
  hasMore = true;
  isFiltersOpen = false;

  ngOnInit(): void {
    this.loadCategories();
    this.route.queryParams.subscribe(params => {
      // Decrypt query parameters
      const decryptedParams = this.routeEncryption.decryptQueryParams(params);
      
      if (decryptedParams['search']) {
        this.searchQuery = decryptedParams['search'];
        this.filters.search = decryptedParams['search'];
      }
      if (decryptedParams['category']) {
        this.selectedCategory = decryptedParams['category'];
        this.filters.category = decryptedParams['category'];
      }
      // Handle sale parameter (boolean, doesn't need encryption)
      if (params['sale']) {
        this.filters.onSale = params['sale'] === 'true' || params['sale'] === true;
      }
      this.loadProducts();
    });
    
    // Lazy loading on scroll
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', this.scrollHandler);
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }

  loadCategories(): void {
    this.productsService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }

  loadProducts(append = false): void {
    if (!append) {
      this.isLoading = true;
    } else {
      this.isLoadingMore = true;
    }
    
    this.filters.search = this.searchQuery || undefined;
    this.filters.category = this.selectedCategory || undefined;
    this.filters.minPrice = this.minPrice || undefined;
    this.filters.maxPrice = this.maxPrice || undefined;
    this.filters.sortBy = this.sortBy;
    this.filters.page = this.currentPage;
    this.filters.limit = this.pageSize;

    this.productsService.getProducts(this.filters).subscribe({
      next: (response) => {
        if (append) {
          this.products = [...this.products, ...response.products];
        } else {
          this.products = response.products;
        }
        this.totalProducts = response.total;
        this.hasMore = this.products.length < response.total;
        this.isLoading = false;
        this.isLoadingMore = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.isLoading = false;
        this.isLoadingMore = false;
      }
    });
  }

  loadMore(): void {
    if (!this.isLoadingMore && this.hasMore) {
      this.currentPage++;
      this.loadProducts(true);
    }
  }

  onScroll(): void {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop + windowHeight >= documentHeight - 200) {
      this.loadMore();
    }
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadProducts();
    // Close filters on mobile after search
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      this.closeFilters();
    }
  }

  onCategoryChange(): void {
    this.currentPage = 1;
    this.loadProducts();
    // Close filters on mobile after category change
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      this.closeFilters();
    }
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.loadProducts();
    // Close filters on mobile after filter change
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      this.closeFilters();
    }
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadProducts();
    window.scrollTo(0, 0);
  }

  get totalPages(): number {
    return Math.ceil(this.totalProducts / this.pageSize);
  }

  onQuickView(product: Product): void {
    this.quickViewProduct = product;
    this.isQuickViewOpen = true;
  }

  closeQuickView(): void {
    this.isQuickViewOpen = false;
    this.quickViewProduct = null;
  }

  toggleColor(color: string): void {
    const index = this.selectedColors.indexOf(color);
    if (index > -1) {
      this.selectedColors.splice(index, 1);
    } else {
      this.selectedColors.push(color);
    }
    this.onFilterChange();
  }

  toggleSize(size: string): void {
    const index = this.selectedSizes.indexOf(size);
    if (index > -1) {
      this.selectedSizes.splice(index, 1);
    } else {
      this.selectedSizes.push(size);
    }
    this.onFilterChange();
  }

  getColorValue(colorName: string): string {
    const colorMap: { [key: string]: string } = {
      'Pink': '#ec4899',
      'Blue': '#3b82f6',
      'Purple': '#a855f7',
      'Yellow': '#eab308',
      'Green': '#22c55e',
      'Red': '#ef4444',
      'Black': '#1f2937',
      'Navy': '#1e3a8a',
      'Grey': '#6b7280',
      'Rainbow': 'linear-gradient(to right, #ef4444, #f97316, #eab308, #22c55e, #3b82f6, #6366f1, #a855f7)'
    };
    return colorMap[colorName] || '#6b7280';
  }

  toggleFilters(): void {
    this.isFiltersOpen = !this.isFiltersOpen;
  }

  closeFilters(): void {
    this.isFiltersOpen = false;
  }
}
