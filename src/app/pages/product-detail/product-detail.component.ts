import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { SkeletonLoaderComponent } from '../../shared/skeleton-loader/skeleton-loader.component';
import { ProductCardComponent } from '../../shared/product-card/product-card.component';
import { BreadcrumbComponent, BreadcrumbItem } from '../../shared/breadcrumb/breadcrumb.component';
import { ToastService } from '../../core/services/toast.service';
import { RouteEncryptionService } from '../../core/services/route-encryption.service';
import { ProductsService, Product } from '../../core/services/products.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { STATIC_PRODUCTS } from '../../core/data/static-data';
import { STATIC_REVIEWS, ProductReview } from '../../core/data/static-reviews';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    HeaderComponent,
    FooterComponent,
    SkeletonLoaderComponent,
    ProductCardComponent,
    BreadcrumbComponent
  ],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productsService = inject(ProductsService);
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);
  private toastService = inject(ToastService);
  private routeEncryption = inject(RouteEncryptionService);

  product: Product | null = null;
  relatedProducts: Product[] = [];
  reviews: ProductReview[] = [];
  isLoading = true;
  selectedSize: string = '';
  selectedColor: string = '';
  quantity = 1;
  selectedImageIndex = 0;
  showAllReviews = false;
  availableSizes: string[] = [];
  availableColors: string[] = [];
  isWriteReviewModalOpen = false;
  reviewForm = {
    rating: 0,
    title: '',
    comment: '',
    size: '',
    color: ''
  };
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Home', route: '/home' },
    { label: 'Products', route: '/products' },
    { label: 'Product Details' }
  ];

  nextImage(): void {
    if (this.product?.images && this.product.images.length > 0) {
      this.selectedImageIndex = (this.selectedImageIndex + 1) % this.product.images.length;
    }
  }

  previousImage(): void {
    if (this.product?.images && this.product.images.length > 0) {
      this.selectedImageIndex = this.selectedImageIndex === 0 
        ? this.product.images.length - 1 
        : this.selectedImageIndex - 1;
    }
  }
  productDetails = {
    material: '100% Cotton',
    care: 'Machine Washable',
    fit: 'Regular Fit',
    origin: 'Made in India',
    ageRange: '3-7 years'
  };

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const encryptedId = params['id'];
      if (encryptedId) {
        // Decrypt the product ID
        const productId = this.routeEncryption.decrypt(encryptedId);
        if (productId) {
          this.loadProduct(productId);
          this.loadRelatedProducts();
        }
      }
    });
  }

  loadProduct(id: string): void {
    this.isLoading = true;
    this.productsService.getProductById(id).subscribe({
      next: (product) => {
        this.product = product;
        // Set available sizes and colors
        this.availableSizes = product.size || [];
        this.availableColors = product.color || [];
        
        if (product.size && product.size.length > 0) {
          this.selectedSize = product.size[0];
        }
        if (product.color && product.color.length > 0) {
          this.selectedColor = product.color[0];
          this.updateImageByColor();
        }
        this.loadReviews(product.id);
        this.loadRelatedProducts();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading product:', err);
        this.isLoading = false;
      }
    });
  }
  
  isSizeAvailable(size: string): boolean {
    return this.availableSizes.includes(size);
  }
  
  isColorAvailable(color: string): boolean {
    return this.availableColors.includes(color);
  }

  loadRelatedProducts(): void {
    if (this.product) {
      // Load related products from same category
      this.relatedProducts = STATIC_PRODUCTS
        .filter(p => p.categoryId === this.product!.categoryId && p.id !== this.product!.id)
        .slice(0, 4);
    }
  }

  loadReviews(productId: string): void {
    this.reviews = STATIC_REVIEWS.filter(r => r.productId === productId);
  }

  updateImageByColor(): void {
    if (this.product && this.selectedColor) {
      // Update image based on selected color - in real app this would come from API
      // For now, we'll just update the index based on color
      const colorIndex = this.product.color?.indexOf(this.selectedColor) || 0;
      if (this.product.images && this.product.images.length > colorIndex) {
        this.selectedImageIndex = colorIndex;
      }
    }
  }

  onColorChange(color: string): void {
    this.selectedColor = color;
    this.updateImageByColor();
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product.id, this.quantity, this.selectedSize, this.selectedColor).subscribe({
        next: () => {
          this.toastService.success('Product added to cart!');
          this.router.navigate(['/cart']);
        },
        error: (err) => {
          console.error('Error adding to cart:', err);
          this.toastService.error('Error adding product to cart. Please try again.');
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

  getAverageRating(): number {
    if (this.reviews.length === 0) return 0;
    const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / this.reviews.length;
  }

  floor(value: number): number {
    return Math.floor(value);
  }

  ceil(value: number): number {
    return Math.ceil(value);
  }

  getRatingDistribution(): { rating: number; count: number; percentage: number }[] {
    const distribution = [5, 4, 3, 2, 1].map(rating => {
      const count = this.reviews.filter(r => r.rating === rating).length;
      const percentage = this.reviews.length > 0 ? (count / this.reviews.length) * 100 : 0;
      return { rating, count, percentage };
    });
    return distribution;
  }

  getDisplayedReviews(): ProductReview[] {
    return this.showAllReviews ? this.reviews : this.reviews.slice(0, 3);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  copyProductLink(): void {
    if (this.product) {
      const url = `${window.location.origin}/product/${this.product.id}`;
      navigator.clipboard.writeText(url).then(() => {
        this.toastService.success('Link copied to clipboard!');
      }).catch(err => {
        console.error('Failed to copy link:', err);
        this.toastService.error('Failed to copy link. Please try again.');
      });
    }
  }

  shareOnFacebook(): void {
    if (this.product) {
      const url = encodeURIComponent(`${window.location.origin}/product/${this.product.id}`);
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    }
  }

  shareOnWhatsApp(): void {
    if (this.product) {
      const url = encodeURIComponent(`${window.location.origin}/product/${this.product.id}`);
      const text = encodeURIComponent(`Check out ${this.product.name} on bAttire Basket!`);
      window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
    }
  }

  openWriteReviewModal(): void {
    this.isWriteReviewModalOpen = true;
    this.reviewForm = {
      rating: 0,
      title: '',
      comment: '',
      size: this.selectedSize || '',
      color: this.selectedColor || ''
    };
  }

  closeWriteReviewModal(): void {
    this.isWriteReviewModalOpen = false;
    this.reviewForm = {
      rating: 0,
      title: '',
      comment: '',
      size: '',
      color: ''
    };
  }

  setRating(rating: number): void {
    this.reviewForm.rating = rating;
  }

  submitReview(): void {
    if (!this.reviewForm.rating || !this.reviewForm.title || !this.reviewForm.comment) {
      this.toastService.error('Please fill in all required fields');
      return;
    }

    if (!this.product) {
      return;
    }

    const newReview: ProductReview = {
      id: Date.now().toString(),
      productId: this.product.id,
      userId: 'current-user', // In real app, get from auth service
      userName: 'You', // In real app, get from auth service
      rating: this.reviewForm.rating,
      title: this.reviewForm.title,
      comment: this.reviewForm.comment,
      verified: true,
      date: new Date().toISOString().split('T')[0],
      helpful: 0,
      size: this.reviewForm.size || undefined,
      color: this.reviewForm.color || undefined
    };

    // Add review to the list
    this.reviews.unshift(newReview);
    this.toastService.success('Thank you for your review!');
    this.closeWriteReviewModal();
  }

  markHelpful(review: ProductReview): void {
    review.helpful++;
    this.toastService.success('Thank you for your feedback!');
  }
}
