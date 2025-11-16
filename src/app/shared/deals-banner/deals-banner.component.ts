import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-deals-banner',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './deals-banner.component.html',
  styleUrl: './deals-banner.component.css'
})
export class DealsBannerComponent implements OnInit, OnDestroy {
  @Input() showBanner = true;
  deals = [
    { text: '🎉 Flash Sale: Up to 50% OFF on Selected Items', link: '/products' },
    { text: '🚚 Free Shipping on Orders Above ₹1000', link: '/products' },
    { text: '🎁 Buy 2 Get 1 Free on Kids Wear', link: '/products' }
  ];
  currentDealIndex = 0;
  private intervalId: any;

  ngOnInit(): void {
    if (this.showBanner) {
      this.intervalId = setInterval(() => {
        this.currentDealIndex = (this.currentDealIndex + 1) % this.deals.length;
      }, 5000);
    }
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}

