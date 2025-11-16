import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HttpClient } from '@angular/common/http';

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

@Component({
  selector: 'app-addresses',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, HeaderComponent, FooterComponent],
  templateUrl: './addresses.component.html',
  styleUrl: './addresses.component.css'
})
export class AddressesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  addresses: Address[] = [];
  addressForm: FormGroup;
  isLoading = true;
  isSubmitting = false;
  isEditing = false;
  editingAddressId: string | null = null;

  constructor() {
    this.addressForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', Validators.required],
      country: ['', Validators.required],
      isDefault: [false]
    });
  }

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses(): void {
    this.isLoading = true;
    this.http.get<Address[]>('/api/user/addresses').subscribe({
      next: (addresses) => {
        this.addresses = addresses;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading addresses:', err);
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.addressForm.valid) {
      this.isSubmitting = true;
      
      if (this.isEditing && this.editingAddressId) {
        this.http.put(`/api/user/addresses/${this.editingAddressId}`, this.addressForm.value).subscribe({
          next: () => {
            this.isSubmitting = false;
            this.isEditing = false;
            this.editingAddressId = null;
            this.addressForm.reset();
            this.loadAddresses();
          },
          error: (err) => {
            console.error('Error updating address:', err);
            this.isSubmitting = false;
          }
        });
      } else {
        this.http.post('/api/user/addresses', this.addressForm.value).subscribe({
          next: () => {
            this.isSubmitting = false;
            this.addressForm.reset();
            this.loadAddresses();
          },
          error: (err) => {
            console.error('Error creating address:', err);
            this.isSubmitting = false;
          }
        });
      }
    }
  }

  editAddress(address: Address): void {
    this.isEditing = true;
    this.editingAddressId = address.id;
    this.addressForm.patchValue(address);
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editingAddressId = null;
    this.addressForm.reset();
  }

  deleteAddress(addressId: string): void {
    // Show confirmation via toast and proceed (in production, use a proper confirmation dialog)
    if (window.confirm('Are you sure you want to delete this address?')) {
      this.http.delete(`/api/user/addresses/${addressId}`).subscribe({
        next: () => {
          this.loadAddresses();
        },
        error: (err) => {
          console.error('Error deleting address:', err);
        }
      });
    }
  }

  setDefaultAddress(addressId: string): void {
    this.http.put(`/api/user/addresses/${addressId}/default`, {}).subscribe({
      next: () => {
        this.loadAddresses();
      },
      error: (err) => {
        console.error('Error setting default address:', err);
      }
    });
  }
}
