import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  signupForm: FormGroup;
  otpForm: FormGroup;
  isLoading = false;
  error: string | null = null;
  
  // OTP verification states
  step: 'form' | 'email-otp' | 'phone-otp' = 'form';
  emailOTP: string = '';
  phoneOTP: string = '';
  isSendingEmailOTP = false;
  isSendingPhoneOTP = false;
  isVerifyingOTP = false;
  emailOTPSent = false;
  phoneOTPSent = false;
  emailVerified = false;
  phoneVerified = false;
  countdown = 0;
  phoneCountdown = 0;
  private emailCountdownInterval: any;
  private phoneCountdownInterval: any;

  constructor() {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });

    this.otpForm = this.fb.group({
      emailOTP: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
      phoneOTP: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]]
    });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    return null;
  }

  sendEmailOTP(): void {
    const email = this.signupForm.get('email')?.value;
    if (!email || this.signupForm.get('email')?.invalid) {
      this.error = 'Please enter a valid email address';
      this.toastService.error('Please enter a valid email address');
      return;
    }

    this.isSendingEmailOTP = true;
    this.error = null;
    
    // Simulate OTP sending (in real app, call API)
    setTimeout(() => {
      this.isSendingEmailOTP = false;
      this.emailOTPSent = true;
      this.countdown = 60;
      this.startCountdown('email');
      this.error = null;
      this.toastService.success(`OTP sent to ${email}`);
    }, 1000);
  }

  sendPhoneOTP(): void {
    const phone = this.signupForm.get('phone')?.value;
    if (!phone || this.signupForm.get('phone')?.invalid) {
      this.error = 'Please enter a valid phone number';
      this.toastService.error('Please enter a valid phone number');
      return;
    }

    this.isSendingPhoneOTP = true;
    this.error = null;
    
    // Simulate OTP sending (in real app, call API)
    setTimeout(() => {
      this.isSendingPhoneOTP = false;
      this.phoneOTPSent = true;
      this.phoneCountdown = 60;
      this.startCountdown('phone');
      this.error = null;
      this.toastService.success(`OTP sent to +91 ${phone}`);
    }, 1000);
  }

  verifyEmailOTP(): void {
    const otp = this.otpForm.get('emailOTP')?.value;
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
        this.emailVerified = true;
        this.toastService.success('Email verified successfully!');
        this.step = 'phone-otp';
        this.sendPhoneOTP();
      } else {
        this.error = 'Invalid OTP. Please try again.';
        this.toastService.error('Invalid OTP. Please try again.');
      }
    }, 1000);
  }

  verifyPhoneOTP(): void {
    const otp = this.otpForm.get('phoneOTP')?.value;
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
        this.phoneVerified = true;
        this.toastService.success('Phone verified successfully!');
        this.completeSignup();
      } else {
        this.error = 'Invalid OTP. Please try again.';
        this.toastService.error('Invalid OTP. Please try again.');
      }
    }, 1000);
  }

  startCountdown(type: 'email' | 'phone'): void {
    if (type === 'email') {
      if (this.emailCountdownInterval) {
        clearInterval(this.emailCountdownInterval);
      }
      this.emailCountdownInterval = setInterval(() => {
        this.countdown--;
        if (this.countdown <= 0) {
          clearInterval(this.emailCountdownInterval);
        }
      }, 1000);
    } else {
      if (this.phoneCountdownInterval) {
        clearInterval(this.phoneCountdownInterval);
      }
      this.phoneCountdownInterval = setInterval(() => {
        this.phoneCountdown--;
        if (this.phoneCountdown <= 0) {
          clearInterval(this.phoneCountdownInterval);
        }
      }, 1000);
    }
  }

  proceedToEmailOTP(): void {
    if (this.signupForm.get('name')?.valid && this.signupForm.get('email')?.valid) {
      this.step = 'email-otp';
      this.sendEmailOTP();
    }
  }

  completeSignup(): void {
    if (this.signupForm.valid && this.emailVerified && this.phoneVerified) {
      this.isLoading = true;
      this.error = null;

      const { name, email, phone, password } = this.signupForm.value;

      this.authService.signup({ name, email, phone, password }).subscribe({
        next: () => {
          this.isLoading = false;
          this.toastService.success('Account created successfully! Welcome to bAttire Basket!');
          this.router.navigate(['/home']);
        },
        error: (err) => {
          this.isLoading = false;
          this.error = err.error?.message || 'Signup failed. Please try again.';
          this.toastService.error(err.error?.message || 'Signup failed. Please try again.');
        }
      });
    }
  }

  resendEmailOTP(): void {
    if (this.countdown <= 0) {
      this.sendEmailOTP();
    } else {
      this.toastService.info(`Please wait ${this.countdown} seconds before resending`);
    }
  }

  resendPhoneOTP(): void {
    if (this.phoneCountdown <= 0) {
      this.sendPhoneOTP();
    } else {
      this.toastService.info(`Please wait ${this.phoneCountdown} seconds before resending`);
    }
  }

  formatOTPInput(event: Event, type: 'email' | 'phone'): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/[^0-9]/g, '');
    if (type === 'email') {
      this.otpForm.get('emailOTP')?.setValue(value);
    } else {
      this.otpForm.get('phoneOTP')?.setValue(value);
    }
  }
}
