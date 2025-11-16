import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-splash',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './splash.component.html',
  styleUrl: './splash.component.css'
})
export class SplashComponent implements OnInit {
  private router = inject(Router);
  private authService = inject(AuthService);

  ngOnInit(): void {
    // Show splash for 2 seconds, then redirect
    setTimeout(() => {
      if (this.authService.isAuthenticated()) {
        this.router.navigate(['/home']);
      } else {
        this.router.navigate(['/home']);
      }
    }, 2000);
  }
}
