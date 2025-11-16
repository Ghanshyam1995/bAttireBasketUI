import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Product } from '../../core/services/products.service';

@Component({
  selector: 'app-product-carousel',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent],
  templateUrl: './product-carousel.component.html',
  styleUrl: './product-carousel.component.css'
})
export class ProductCarouselComponent implements OnInit, OnDestroy {
  @Input() products: Product[] = [];
  @Input() title: string = '';
  @Input() rows: number = 1;
  @Input() showArrows: boolean = true;
  @Output() quickView = new EventEmitter<Product>();
  
  currentIndex = 0;
  itemsPerView = 4;

  ngOnInit(): void {
    this.updateItemsPerView();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', () => this.updateItemsPerView());
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', () => this.updateItemsPerView());
    }
  }

  updateItemsPerView(): void {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) {
        this.itemsPerView = 4;
      } else if (window.innerWidth >= 768) {
        this.itemsPerView = 3;
      } else if (window.innerWidth >= 640) {
        this.itemsPerView = 2;
      } else {
        this.itemsPerView = 1;
      }
    }
  }

  get maxIndex(): number {
    if (this.products.length <= this.itemsPerView) return 0;
    return Math.ceil((this.products.length - this.itemsPerView) / this.itemsPerView) * this.itemsPerView;
  }

  /**
   * Width of the inner track expressed as a percentage string, computed in the component
   * to avoid using global Math in the template (Angular template expressions can't access
   * global objects reliably).
   */
  get trackWidth(): string {
    const groups = Math.ceil(this.products.length / this.itemsPerView);
    return (groups * 100) + '%';
  }

  next(): void {
    if (this.currentIndex < this.maxIndex) {
      this.currentIndex = Math.min(this.maxIndex, this.currentIndex + this.itemsPerView);
    }
  }

  previous(): void {
    if (this.currentIndex > 0) {
      this.currentIndex = Math.max(0, this.currentIndex - this.itemsPerView);
    }
  }

  get canGoNext(): boolean {
    return this.currentIndex < this.maxIndex;
  }

  get canGoPrevious(): boolean {
    return this.currentIndex > 0;
  }
}

