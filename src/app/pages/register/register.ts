import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule],
  template: `
    <div class="register-page">
      <div class="register-container">
        <h1>Register</h1>

        <input [(ngModel)]="username" placeholder="Username" />
        <input [(ngModel)]="email" placeholder="Email" />
        <input [(ngModel)]="password" type="password" placeholder="Password" />

        <button (click)="submit()">Register</button>

        <p class="message" *ngIf="message">{{ message }}</p>
      </div>
    </div>
  `,
  styles: [`
    .register-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 160px);
      background: linear-gradient(135deg, #00d6bc, #009688);
      padding: 20px;
    }

    .register-container {
      background: white;
      padding: 40px;
      border-radius: 15px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.2);
      max-width: 400px;
      width: 100%;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    input {
      width: 100%;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid #ccc;
      font-size: 16px;
    }

    button {
      padding: 10px;
      border: none;
      border-radius: 8px;
      background-color: #009688;
      color: white;
      cursor: pointer;
      font-size: 16px;
    }

    button:hover {
      background-color: #00bfa5;
    }

    .message {
      margin-top: 10px;
      color: green;
      font-weight: bold;
    }
  `]
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  message = '';

  submit() {
    if (!this.username || !this.email || !this.password) {
      this.message = 'All fields are required.';
      return;
    }
    this.message = `Registered! Username: ${this.username}`;
  }
}
