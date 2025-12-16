import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  template: `
    <div class="login-page">
      <div class="login-container">
        <h1>Login</h1>

        <input [(ngModel)]="username" placeholder="Username" />
        <input [(ngModel)]="password" type="password" placeholder="Password" />

        <div class="button-group">
          <button routerLink="/register">Register</button> <!-- navigate to register -->
          <button (click)="submit()">Submit</button>
        </div>

        <p class="message" *ngIf="message">{{ message }}</p>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 160px);
      background: linear-gradient(135deg, #00d6bc, #009688);
      padding: 20px;
    }

    .login-container {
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

    .button-group {
      display: flex;
      justify-content: space-between;
      gap: 10px;
    }

    button {
      flex: 1;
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
      color: red;
      font-weight: bold;
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  message = '';

  submit() {
    if (!this.username || !this.password) {
      this.message = 'Username and password are required.';
      return;
    }
    this.message = `Submitted! Username: ${this.username}`;
  }
}
