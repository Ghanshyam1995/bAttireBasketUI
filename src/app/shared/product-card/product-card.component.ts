import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../core/services/products.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { ToastService } from '../../core/services/toast.service';
import { RouteEncryptionService } from '../../core/services/route-encryption.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() quickView = new EventEmitter<Product>();
  
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);
  private toastService = inject(ToastService);
  private routeEncryption = inject(RouteEncryptionService);

  addToCart(): void {
    this.cartService.addToCart(this.product.id, 1).subscribe({
      next: () => {
        this.toastService.success('Product added to cart!');
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        this.toastService.error('Error adding product to cart. Please try again.');
      }
    });
  }

  toggleWishlist(): void {
    if (this.isInWishlist()) {
      this.wishlistService.removeFromWishlist(this.product.id).subscribe();
    } else {
      this.wishlistService.addToWishlist(this.product.id).subscribe();
    }
  }

  isInWishlist(): boolean {
    return this.wishlistService.isInWishlist(this.product.id);
  }

  getDiscount(): number | null {
    if (this.product.originalPrice && this.product.originalPrice > this.product.price) {
      return Math.round(((this.product.originalPrice - this.product.price) / this.product.originalPrice) * 100);
    }
    return null;
  }

  onQuickView(): void {
    this.quickView.emit(this.product);
  }

  getProductColor(): string {
    // Check if product is for girls (pink) or boys (blue)
    if (this.product.categoryId === 'girls' || this.product.category?.toLowerCase().includes('girl')) {
      return 'pink';
    }
    return 'blue';
  }

  getEncryptedProductId(): string {
    return this.routeEncryption.encrypt(this.product.id);
  }

  copyLink(): void {
    const encryptedId = this.getEncryptedProductId();
    const url = `${window.location.origin}/product/${encryptedId}`;
    navigator.clipboard.writeText(url).then(() => {
      this.toastService.success('Link copied to clipboard!');
    }).catch(err => {
      console.error('Failed to copy link:', err);
      this.toastService.error('Failed to copy link. Please try again.');
    });
  }

  shareOnWhatsApp(): void {
    const encryptedId = this.getEncryptedProductId();
    const url = encodeURIComponent(`${window.location.origin}/product/${encryptedId}`);
    const text = encodeURIComponent(`Check out ${this.product.name} on bAttire Basket!`);
    window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
  }

  shareOnFacebook(): void {
    const encryptedId = this.getEncryptedProductId();
    const url = encodeURIComponent(`${window.location.origin}/product/${encryptedId}`);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  }
}
