import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeroSliderComponent } from '../../shared/hero-slider/hero-slider.component';
import { SkeletonLoaderComponent } from '../../shared/skeleton-loader/skeleton-loader.component';
import { QuickViewComponent } from '../../shared/quick-view/quick-view.component';
import { ProductCarouselComponent } from '../../shared/product-carousel/product-carousel.component';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { DashboardConfig } from '../../core/services/dashboard.service';
import { STATIC_DASHBOARD_CONFIG, getDealsProducts, STATIC_PRODUCTS } from '../../core/data/static-data';
import { Product } from '../../core/services/products.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    HeroSliderComponent,
    SkeletonLoaderComponent,
    QuickViewComponent,
    ProductCarouselComponent,
    ProductCardComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('newProductsSlider', { static: false }) newProductsSlider!: ElementRef<HTMLDivElement>;
  @ViewChild('dealsProductsSlider', { static: false }) dealsProductsSlider!: ElementRef<HTMLDivElement>;

  dashboardConfig: DashboardConfig | null = null;
  isLoading = false;
  quickViewProduct: Product | null = null;
  isQuickViewOpen = false;
  dealsProducts: Product[] = [];
  newProducts: Product[] = [];

  // Slider state
  newProductsScrollPosition = 0;
  dealsProductsScrollPosition = 0;
  touchStartX = 0;
  touchStartY = 0;
  canScrollNewLeft = false;
  canScrollNewRight = true;
  canScrollDealsLeft = false;
  canScrollDealsRight = true;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    // Use static data for now - commented out API call
    // this.loadDashboard();
    
    // Load static dashboard config
    setTimeout(() => {
      this.dashboardConfig = STATIC_DASHBOARD_CONFIG;
      this.dealsProducts = getDealsProducts();
      // Get new products (first 8 products as new)
      this.newProducts = STATIC_PRODUCTS.slice(0, 8);
      this.isLoading = false;
    }, 500); // Small delay to show loading state

    // API call commented out
    // this.loadDashboard();
  }

  ngAfterViewInit(): void {
    // Initialize sliders after view init
    setTimeout(() => {
      this.updateScrollButtons();
      // Listen to scroll events
      if (this.newProductsSlider) {
        this.newProductsSlider.nativeElement.addEventListener('scroll', () => this.updateScrollButtons());
      }
      if (this.dealsProductsSlider) {
        this.dealsProductsSlider.nativeElement.addEventListener('scroll', () => this.updateScrollButtons());
      }
    }, 100);
  }

  updateScrollButtons(): void {
    if (this.newProductsSlider) {
      const slider = this.newProductsSlider.nativeElement;
      const currentScroll = slider.scrollLeft;
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      this.canScrollNewLeft = currentScroll > 0;
      this.canScrollNewRight = currentScroll < maxScroll - 1;
    }
    if (this.dealsProductsSlider) {
      const slider = this.dealsProductsSlider.nativeElement;
      const currentScroll = slider.scrollLeft;
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      this.canScrollDealsLeft = currentScroll > 0;
      this.canScrollDealsRight = currentScroll < maxScroll - 1;
    }
    this.cdr.detectChanges();
  }

  onQuickView(product: Product): void {
    this.quickViewProduct = product;
    this.isQuickViewOpen = true;
  }

  closeQuickView(): void {
    this.isQuickViewOpen = false;
    this.quickViewProduct = null;
  }

  // Touch event handlers for New Products
  onNewProductsTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
  }

  onNewProductsTouchMove(event: TouchEvent): void {
    event.preventDefault();
  }

  onNewProductsTouchEnd(event: TouchEvent): void {
    if (!this.newProductsSlider) return;
    
    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;
    const diffX = this.touchStartX - touchEndX;
    const diffY = this.touchStartY - touchEndY;

    // Only swipe if horizontal movement is greater than vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      const slider = this.newProductsSlider.nativeElement;
      const cardWidth = slider.querySelector('.product-card')?.clientWidth || 280;
      const scrollAmount = cardWidth + 16; // card width + gap

      if (diffX > 0) {
        // Swipe left - scroll right
        this.scrollNewProducts('right', scrollAmount);
      } else {
        // Swipe right - scroll left
        this.scrollNewProducts('left', scrollAmount);
      }
    }
  }

  scrollNewProducts(direction: 'left' | 'right', amount: number): void {
    if (!this.newProductsSlider) return;
    const slider = this.newProductsSlider.nativeElement;
    const currentScroll = slider.scrollLeft;
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (direction === 'right' && currentScroll < maxScroll) {
      slider.scrollTo({
        left: Math.min(currentScroll + amount, maxScroll),
        behavior: 'smooth'
      });
    } else if (direction === 'left' && currentScroll > 0) {
      slider.scrollTo({
        left: Math.max(currentScroll - amount, 0),
        behavior: 'smooth'
      });
    }
    setTimeout(() => this.updateScrollButtons(), 300);
  }

  // Touch event handlers for Deals Products
  onDealsProductsTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
  }

  onDealsProductsTouchMove(event: TouchEvent): void {
    event.preventDefault();
  }

  onDealsProductsTouchEnd(event: TouchEvent): void {
    if (!this.dealsProductsSlider) return;
    
    const touchEndX = event.changedTouches[0].clientX;
    const touchEndY = event.changedTouches[0].clientY;
    const diffX = this.touchStartX - touchEndX;
    const diffY = this.touchStartY - touchEndY;

    // Only swipe if horizontal movement is greater than vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      const slider = this.dealsProductsSlider.nativeElement;
      const cardWidth = slider.querySelector('.product-card')?.clientWidth || 280;
      const scrollAmount = cardWidth + 16; // card width + gap

      if (diffX > 0) {
        // Swipe left - scroll right
        this.scrollDealsProducts('right', scrollAmount);
      } else {
        // Swipe right - scroll left
        this.scrollDealsProducts('left', scrollAmount);
      }
    }
  }

  scrollDealsProducts(direction: 'left' | 'right', amount: number): void {
    if (!this.dealsProductsSlider) return;
    const slider = this.dealsProductsSlider.nativeElement;
    const currentScroll = slider.scrollLeft;
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (direction === 'right' && currentScroll < maxScroll) {
      slider.scrollTo({
        left: Math.min(currentScroll + amount, maxScroll),
        behavior: 'smooth'
      });
    } else if (direction === 'left' && currentScroll > 0) {
      slider.scrollTo({
        left: Math.max(currentScroll - amount, 0),
        behavior: 'smooth'
      });
    }
    setTimeout(() => this.updateScrollButtons(), 300);
  }

  canScrollNewProducts(direction: 'left' | 'right'): boolean {
    if (!this.newProductsSlider) return false;
    const slider = this.newProductsSlider.nativeElement;
    const currentScroll = slider.scrollLeft;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    
    if (direction === 'left') return currentScroll > 0;
    return currentScroll < maxScroll;
  }

  canScrollDealsProducts(direction: 'left' | 'right'): boolean {
    if (!this.dealsProductsSlider) return false;
    const slider = this.dealsProductsSlider.nativeElement;
    const currentScroll = slider.scrollLeft;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    
    if (direction === 'left') return currentScroll > 0;
    return currentScroll < maxScroll;
  }
}

  // loadDashboard(): void {
  //   this.isLoading = true;
  //   this.dashboardService.getDashboardConfig().subscribe({
  //     next: (config) => {
  //       this.dashboardConfig = config;
  //       this.isLoading = false;
  //     },
  //     error: (err) => {
  //       console.error('Error loading dashboard:', err);
  //       this.isLoading = false;
  //       this.dashboardConfig = STATIC_DASHBOARD_CONFIG;
  //     }
  //   });
  // }
//}
