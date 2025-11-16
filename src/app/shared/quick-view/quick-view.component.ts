import { Component, Input, Output, EventEmitter, inject, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from '../../core/services/products.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { ToastService } from '../../core/services/toast.service';
import { RouteEncryptionService } from '../../core/services/route-encryption.service';

@Component({
  selector: 'app-quick-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quick-view.component.html',
  styleUrl: './quick-view.component.css'
})
export class QuickViewComponent implements OnChanges {
  @Input() product: Product | null = null;
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();

  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);
  private router = inject(Router);
  private toastService = inject(ToastService);
  private routeEncryption = inject(RouteEncryptionService);

  selectedSize: string = '';
  selectedColor: string = '';
  quantity = 1;
  selectedImageIndex = 0;

  ngOnInit(): void {
    if (this.product) {
      if (this.product.size && this.product.size.length > 0) {
        this.selectedSize = this.product.size[0];
      }
      if (this.product.color && this.product.color.length > 0) {
        this.selectedColor = this.product.color[0];
      }
    }
  }

  ngOnChanges(): void {
    if (this.product) {
      if (this.product.size && this.product.size.length > 0) {
        this.selectedSize = this.product.size[0];
      }
      if (this.product.color && this.product.color.length > 0) {
        this.selectedColor = this.product.color[0];
      }
      this.selectedImageIndex = 0;
    }
  }

  closeModal(): void {
    this.close.emit();
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product.id, this.quantity, this.selectedSize, this.selectedColor).subscribe({
        next: () => {
          this.closeModal();
          // Show success message
        },
        error: (err) => {
          console.error('Error adding to cart:', err);
        }
      });
    }
  }

  toggleWishlist(): void {
    if (this.product) {
      if (this.isInWishlist()) {
        this.wishlistService.removeFromWishlist(this.product.id).subscribe();
      } else {
        this.wishlistService.addToWishlist(this.product.id).subscribe();
      }
    }
  }

  isInWishlist(): boolean {
    return this.product ? this.wishlistService.isInWishlist(this.product.id) : false;
  }

  viewProduct(): void {
    if (this.product) {
      this.closeModal();
      const encryptedId = this.routeEncryption.encrypt(this.product.id);
      this.router.navigate(['/product', encryptedId]);
    }
  }

  getDiscount(): number | null {
    if (this.product && this.product.originalPrice && this.product.originalPrice > this.product.price) {
      return Math.round(((this.product.originalPrice - this.product.price) / this.product.originalPrice) * 100);
    }
    return null;
  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  getProductColor(): string {
    // Check if product is for girls (pink) or boys (blue)
    if (this.product?.categoryId === 'girls' || this.product?.category?.toLowerCase().includes('girl')) {
      return 'pink';
    }
    return 'blue';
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

  getProductImages(): string[] {
    if (this.product?.images && this.product.images.length > 0) {
      return this.product.images;
    }
    return this.product?.image ? [this.product.image] : [];
  }

  nextImage(): void {
    const images = this.getProductImages();
    if (images.length > 0) {
      this.selectedImageIndex = (this.selectedImageIndex + 1) % images.length;
    }
  }

  previousImage(): void {
    const images = this.getProductImages();
    if (images.length > 0) {
      this.selectedImageIndex = this.selectedImageIndex === 0 
        ? images.length - 1 
        : this.selectedImageIndex - 1;
    }
  }
}

