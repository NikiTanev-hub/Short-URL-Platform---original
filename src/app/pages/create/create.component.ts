import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="create-page">
      <div class="create-container">
        <h2>Create Short URL</h2>

        <input [(ngModel)]="longUrl" 
               (ngModelChange)="validateUrl()" 
               placeholder="Enter full URL (https://...)"/>

        <!-- Live validation message -->
        <p class="error" *ngIf="error">{{ error }}</p>

        <button (click)="generateShortUrl()" [disabled]="!!error || !longUrl">
          Generate
        </button>

        <!-- Short URL output -->
        <p class="success" *ngIf="shortUrl">Short URL: {{ shortUrl }}</p>
      </div>
    </div>
  `,
  styles: [`
    .create-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 140px);
      padding-top: 40px;
      padding-bottom: 40px;
      background: linear-gradient(135deg, #00d6bc, #009688);
    }

    .create-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      max-width: 400px;
      padding: 40px;
      border: 2px solid #009688;
      border-radius: 15px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.2);
      background-color: #ffffff;
      color: #333;
      text-align: center;
      font-family: Arial, sans-serif;
    }

    input {
      padding: 10px;
      width: 100%;
      margin-bottom: 15px;
      border: 1px solid #ccc;
      border-radius: 8px;
      font-size: 16px;
    }

    button {
      padding: 10px 20px;
      background-color: #009688;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 16px;
      transition: 0.3s;
    }

    button:hover:enabled {
      background-color: #00bfa5;
    }

    button:disabled {
      background-color: #a0a0a0;
      cursor: not-allowed;
    }

    p.success {
      margin-top: 15px;
      font-weight: bold;
      color: #009688;
    }

    p.error {
      margin-top: 15px;
      font-weight: bold;
      color: red;
    }
  `]
})
export class CreateComponent {
  longUrl = '';
  shortUrl = '';
  error = '';

  validateUrl() {
    this.shortUrl = ''; // clear previous output
    if (!this.longUrl) {
      this.error = 'URL is required.';
      return;
    }
    if (!this.longUrl.startsWith('http://') && !this.longUrl.startsWith('https://')) {
      this.error = 'URL must start with "http://" or "https://".';
      return;
    }
    this.error = ''; // valid
  }

  generateShortUrl() {
    if (!this.error && this.longUrl) {
      this.shortUrl = 'https://short.url/' + Math.random().toString(36).substring(2, 8);
    }
  }
}
