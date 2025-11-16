import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RouteEncryptionService {
  private readonly secretKey = 'bAttireBasket2024SecretKey'; // In production, use environment variable
  private readonly ivLength = 16;

  /**
   * Encrypts a value for use in route parameters or query strings
   */
  encrypt(value: string | number): string {
    const stringValue = String(value);
    try {
      // Simple base64 encoding with obfuscation for client-side encryption
      // In production, use proper encryption library like crypto-js
      const encoded = btoa(stringValue + '|' + Date.now());
      // Add some obfuscation
      return this.obfuscate(encoded);
    } catch (error) {
      console.error('Encryption error:', error);
      return stringValue;
    }
  }

  /**
   * Decrypts a value from route parameters or query strings
   */
  decrypt(encryptedValue: string): string {
    try {
      // Reverse obfuscation
      const deobfuscated = this.deobfuscate(encryptedValue);
      // Decode base64
      const decoded = atob(deobfuscated);
      // Extract original value (remove timestamp)
      const parts = decoded.split('|');
      return parts[0];
    } catch (error) {
      console.error('Decryption error:', error);
      // If decryption fails, try to use the value as-is (for backward compatibility)
      return encryptedValue;
    }
  }

  /**
   * Obfuscates the encoded string to make it less obvious
   */
  private obfuscate(value: string): string {
    // Simple character substitution
    return value
      .split('')
      .map(char => {
        const code = char.charCodeAt(0);
        // Shift characters to make it less readable
        return String.fromCharCode(code + 1);
      })
      .join('');
  }

  /**
   * Deobfuscates the string
   */
  private deobfuscate(value: string): string {
    return value
      .split('')
      .map(char => {
        const code = char.charCodeAt(0);
        // Reverse the shift
        return String.fromCharCode(code - 1);
      })
      .join('');
  }

  /**
   * Encrypts query parameters object
   */
  encryptQueryParams(params: { [key: string]: string | number | boolean | null | undefined }): { [key: string]: string } {
    const encrypted: { [key: string]: string } = {};
    for (const [key, value] of Object.entries(params)) {
      if (value !== null && value !== undefined) {
        encrypted[key] = this.encrypt(String(value));
      }
    }
    return encrypted;
  }

  /**
   * Decrypts query parameters object
   */
  decryptQueryParams(params: { [key: string]: string }): { [key: string]: string } {
    const decrypted: { [key: string]: string } = {};
    for (const [key, value] of Object.entries(params)) {
      try {
        decrypted[key] = this.decrypt(value);
      } catch (error) {
        // If decryption fails, use original value (for backward compatibility)
        decrypted[key] = value;
      }
    }
    return decrypted;
  }
}

