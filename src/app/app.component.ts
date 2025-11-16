import { Component, OnInit } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { ToastComponent } from './shared/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, ToastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'bAttire Basket';
  isLoading = true;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Show loading for initial load
    setTimeout(() => {
      this.isLoading = false;
    }, 800);

    // Show loading on route changes and hide after navigation completes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Show loading on route change
        this.isLoading = true;
        // Hide loading after a short delay
        setTimeout(() => {
          this.isLoading = false;
        }, 500);
      });
  }
}
