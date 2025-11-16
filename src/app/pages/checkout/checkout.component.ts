import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormsModule,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { SkeletonLoaderComponent } from '../../shared/skeleton-loader/skeleton-loader.component';
import { CartService, Cart } from '../../core/services/cart.service';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    SkeletonLoaderComponent,
  ],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  private fb = inject(FormBuilder);
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private http = inject(HttpClient);
  private router = inject(Router);

  cart: Cart | null = null;
  isLoading = true;
  isSubmitting = false;

  checkoutForm: FormGroup;
  couponForm: FormGroup;
  paymentMethod = 'card';
  appliedCoupon: any = null;
  couponCode = '';
  availableCoupons = [
    {
      code: 'WELCOME10',
      discount: 10,
      minOrder: 500,
      description: '10% off on orders above ₹500',
    },
    {
      code: 'KIDS20',
      discount: 20,
      minOrder: 1500,
      description: '20% off on orders above ₹1500',
    },
    {
      code: 'SUMMER30',
      discount: 30,
      minOrder: 2500,
      description: '30% off on orders above ₹2500',
    },
    {
      code: 'FIRST50',
      discount: 50,
      minOrder: 5000,
      description: '50% off on orders above ₹5000',
    },
  ];
  couponError = '';

  constructor() {
    this.checkoutForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required],
      country: ['India', Validators.required],
      cardNumber: ['', Validators.required],
      cardName: ['', Validators.required],
      expiryDate: ['', Validators.required],
      cvv: ['', Validators.required],
    });

    this.couponForm = this.fb.group({
      couponCode: [''],
    });
  }

  ngOnInit(): void {
    this.loadCart();
    const user = this.authService.getCurrentUser();
    if (user) {
      this.checkoutForm.patchValue({
        email: user.email,
        firstName: user.name.split(' ')[0] || '',
        lastName: user.name.split(' ').slice(1).join(' ') || '',
      });
    }
  }

  loadCart(): void {
    this.isLoading = true;
    this.cartService.getCart().subscribe({
      next: (cart) => {
        this.cart = cart;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading cart:', err);
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    if (this.checkoutForm.valid && this.cart) {
      this.isSubmitting = true;

      const orderData = {
        ...this.checkoutForm.value,
        cart: this.cart,
        paymentMethod: this.paymentMethod,
      };

      this.http.post('/api/orders', orderData).subscribe({
        next: (response: any) => {
          this.isSubmitting = false;
          this.cartService.clearCart().subscribe();
          this.router.navigate(['/order-status'], {
            queryParams: { orderId: response.orderId },
          });
        },
        error: (err) => {
          console.error('Error placing order:', err);
          this.isSubmitting = false;
        },
      });
    }
  }

  applyCoupon = () => {
    if (!this.couponCode.trim()) return;

    const coupon = this.availableCoupons.find(
      (c) => c.code.toUpperCase() === this.couponCode.toUpperCase().trim()
    );

    if (!coupon) {
      this.couponError = 'Invalid coupon code';
      return;
    }

    if (this.cart && this.cart.subtotal < coupon.minOrder) {
      this.couponError = `Minimum order of ₹${coupon.minOrder} required for this coupon`;
      return;
    }

    this.appliedCoupon = coupon;
    this.couponError = '';
    // Apply discount to cart
    if (this.cart) {
      const discount = (this.cart.subtotal * coupon.discount) / 100;
      this.cart.total = this.cart.total - discount;
    }
  };

  removeCoupon(): void {
    if (this.cart && this.appliedCoupon) {
      const discount = (this.cart.subtotal * this.appliedCoupon.discount) / 100;
      this.cart.total = this.cart.total + discount;
    }
    this.appliedCoupon = null;
    this.couponCode = '';
    this.couponError = '';
  }

  getCartTotal(): number {
    if (!this.cart) return 0;
    if (this.appliedCoupon) {
      const discount = (this.cart.subtotal * this.appliedCoupon.discount) / 100;
      return this.cart.total - discount;
    }
    return this.cart.total;
  }
}
