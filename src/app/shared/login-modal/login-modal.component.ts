import { Component, EventEmitter, inject, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-login-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login-modal.component.html',
  styleUrl: './login-modal.component.css'
})
export class LoginModalComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  @Output() close = new EventEmitter<void>();
  @Output() switchToSignup = new EventEmitter<void>();

  loginForm: FormGroup;
  forgotPasswordForm: FormGroup;
  isLoading = false;
  error: string | null = null;
  isOpen = true;
  loginType: 'email' | 'phone' = 'email';
  showForgotPassword = false;
  forgotPasswordStep: 'email' | 'otp' | 'reset' = 'email';
  otpSent = false;
  otpVerified = false;
  countdown = 0;
  isSendingOTP = false;
  isVerifyingOTP = false;
  private countdownInterval: any;

  constructor() {
    this.loginForm = this.fb.group({
      emailOrPhone: ['', [Validators.required, this.emailOrPhoneValidator.bind(this)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    this.forgotPasswordForm = this.fb.group({
      emailOrPhone: ['', [Validators.required, this.emailOrPhoneValidator.bind(this)]],
      otp: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const newPassword = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    
    if (newPassword && confirmPassword && newPassword.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    return null;
  }

  emailOrPhoneValidator(control: any) {
    if (!control.value) {
      return null;
    }
    const value = control.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;
    
    if (emailPattern.test(value) || phonePattern.test(value)) {
      return null;
    }
    return { invalidEmailOrPhone: true };
  }

  isEmail(value: string): boolean {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value);
  }

  isPhone(value: string): boolean {
    const phonePattern = /^[0-9]{10}$/;
    return phonePattern.test(value);
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.error = null;

      const { emailOrPhone, password } = this.loginForm.value;
      const identifier = emailOrPhone.trim();
      
      // Determine if it's email or phone
      this.loginType = this.isEmail(identifier) ? 'email' : 'phone';

      this.authService.login(identifier, password).subscribe({
        next: () => {
          this.isLoading = false;
          this.toastService.success('Login successful! Welcome back!');
          this.closeModal();
        },
        error: (err) => {
          this.isLoading = false;
          this.error = err.error?.message || 'Login failed. Please try again.';
          this.toastService.error(err.error?.message || 'Login failed. Please try again.');
        }
      });
    }
  }

  onEmailOrPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    
    // If it looks like a phone number, remove non-numeric characters
    if (/^[0-9]/.test(value)) {
      value = value.replace(/[^0-9]/g, '');
      if (value.length > 10) {
        value = value.substring(0, 10);
      }
      this.loginForm.get('emailOrPhone')?.setValue(value, { emitEvent: false });
    }
  }

  closeModal(): void {
    this.isOpen = false;
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.closeModal();
    }
  }

  onSwitchToSignup(): void {
    this.switchToSignup.emit();
  }

  onForgotPassword(): void {
    this.showForgotPassword = true;
    this.forgotPasswordStep = 'email';
    const emailOrPhone = this.loginForm.get('emailOrPhone')?.value;
    if (emailOrPhone) {
      this.forgotPasswordForm.get('emailOrPhone')?.setValue(emailOrPhone);
    }
  }

  sendResetOTP(): void {
    const emailOrPhone = this.forgotPasswordForm.get('emailOrPhone')?.value;
    if (!emailOrPhone || this.forgotPasswordForm.get('emailOrPhone')?.invalid) {
      this.error = 'Please enter your email address or phone number';
      this.toastService.error('Please enter your email address or phone number');
      return;
    }
    
    const identifier = emailOrPhone.trim();
    const isEmailInput = this.isEmail(identifier);
    const isPhoneInput = this.isPhone(identifier);
    
    if (!isEmailInput && !isPhoneInput) {
      this.error = 'Please enter a valid email address or phone number';
      this.toastService.error('Please enter a valid email address or phone number');
      return;
    }
    
    this.isSendingOTP = true;
    this.error = null;
    
    // Simulate OTP sending (in real app, call API)
    setTimeout(() => {
      this.isSendingOTP = false;
      this.otpSent = true;
      this.forgotPasswordStep = 'otp';
      this.countdown = 60;
      this.startCountdown();
      if (isEmailInput) {
        this.toastService.success(`Password reset OTP sent to ${identifier}`);
      } else {
        this.toastService.success(`Password reset OTP sent to ${identifier}`);
      }
    }, 1000);
  }

  verifyResetOTP(): void {
    const otp = this.forgotPasswordForm.get('otp')?.value;
    if (!otp || otp.length !== 6) {
      this.error = 'Please enter a valid 6-digit OTP';
      this.toastService.error('Please enter a valid 6-digit OTP');
      return;
    }

    this.isVerifyingOTP = true;
    this.error = null;

    // Simulate OTP verification (in real app, call API)
    setTimeout(() => {
      this.isVerifyingOTP = false;
      // For demo, accept any 6-digit OTP
      if (otp.length === 6) {
        this.otpVerified = true;
        this.forgotPasswordStep = 'reset';
        this.toastService.success('OTP verified successfully!');
      } else {
        this.error = 'Invalid OTP. Please try again.';
        this.toastService.error('Invalid OTP. Please try again.');
      }
    }, 1000);
  }

  resetPassword(): void {
    if (this.forgotPasswordForm.get('newPassword')?.invalid || 
        this.forgotPasswordForm.get('confirmPassword')?.invalid ||
        this.forgotPasswordForm.hasError('passwordMismatch')) {
      this.error = 'Please check your password fields';
      this.toastService.error('Passwords do not match or are invalid');
      return;
    }

    this.isLoading = true;
    this.error = null;

    const { emailOrPhone, newPassword } = this.forgotPasswordForm.value;

    // In a real app, this would call an API to reset password
    setTimeout(() => {
      this.isLoading = false;
      this.toastService.success('Password reset successfully! Please login with your new password.');
      this.showForgotPassword = false;
      this.forgotPasswordStep = 'email';
      this.otpSent = false;
      this.otpVerified = false;
      this.forgotPasswordForm.reset();
    }, 1000);
  }

  startCountdown(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
    this.countdownInterval = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        clearInterval(this.countdownInterval);
      }
    }, 1000);
  }

  resendResetOTP(): void {
    if (this.countdown <= 0) {
      this.sendResetOTP();
    } else {
      this.toastService.info(`Please wait ${this.countdown} seconds before resending`);
    }
  }

  formatOTPInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/[^0-9]/g, '');
    if (value.length > 6) {
      this.forgotPasswordForm.get('otp')?.setValue(value.substring(0, 6), { emitEvent: false });
    } else {
      this.forgotPasswordForm.get('otp')?.setValue(value, { emitEvent: false });
    }
  }

  closeForgotPassword(): void {
    this.showForgotPassword = false;
    this.forgotPasswordStep = 'email';
    this.otpSent = false;
    this.otpVerified = false;
    this.countdown = 0;
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
    this.forgotPasswordForm.reset();
  }

  onForgotPasswordBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('bg-black')) {
      this.closeForgotPassword();
    }
  }
}

