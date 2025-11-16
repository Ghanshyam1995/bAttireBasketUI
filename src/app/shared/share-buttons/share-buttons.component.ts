import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-share-buttons',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './share-buttons.component.html',
  styleUrl: './share-buttons.component.css'
})
export class ShareButtonsComponent {
  @Input() productId: string = '';
  @Input() productName: string = '';
  @Input() productImage: string = '';
  
  private baseUrl = window.location.origin;
  private toastService = inject(ToastService);
  
  constructor(private sanitizer: DomSanitizer) {}

  getProductUrl(): string {
    return `${this.baseUrl}/product/${this.productId}`;
  }

  copyLink(): void {
    const url = this.getProductUrl();
    navigator.clipboard.writeText(url).then(() => {
      this.toastService.success('Link copied to clipboard!');
    }).catch(err => {
      console.error('Failed to copy link:', err);
      this.toastService.error('Failed to copy link. Please try again.');
    });
  }

  shareOnWhatsApp(): void {
    const url = encodeURIComponent(this.getProductUrl());
    const text = encodeURIComponent(`Check out ${this.productName} on bAttire Basket!`);
    window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
  }

  shareOnTwitter(): void {
    const url = encodeURIComponent(this.getProductUrl());
    const text = encodeURIComponent(`Check out ${this.productName} on bAttire Basket!`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  }

  shareOnFacebook(): void {
    const url = encodeURIComponent(this.getProductUrl());
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  }
}

