import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { AuthService, User } from '../../core/services/auth.service';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private http = inject(HttpClient);

  profileForm: FormGroup;
  user: User | null = null;
  isLoading = true;
  isSaving = false;

  constructor() {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['']
    });
  }

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    if (this.user) {
      this.profileForm.patchValue({
        name: this.user.name,
        email: this.user.email,
        phone: this.user.phone || ''
      });
    }
    this.isLoading = false;
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.isSaving = true;
      this.http.put('/api/user/profile', this.profileForm.value).subscribe({
        next: (response: any) => {
          this.isSaving = false;
          // Update user in auth service
          if (this.user) {
            this.user = { ...this.user, ...response.user };
          }
          // Show success message
          this.toastService.success('Profile updated successfully!');
        },
        error: (err) => {
          console.error('Error updating profile:', err);
          this.isSaving = false;
          this.toastService.error('Error updating profile. Please try again.');
        }
      });
    }
  }
}
