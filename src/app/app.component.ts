import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="app-container">
      <header>
        <h1>Platform Short URL</h1>
       <nav>
  <a routerLink="/" routerLinkActive="active-link" [routerLinkActiveOptions]="{ exact: true }">Home</a>
  <a routerLink="/create" routerLinkActive="active-link">Create</a>
  <a routerLink="/list" routerLinkActive="active-link">List</a>

  <!-- Login as icon -->
  <a routerLink="/login" routerLinkActive="active-link" class="login-icon">
    <i class="fas fa-user"></i>
  </a>
</nav>

      </header>

      <!-- Page content -->
      <main>
        <router-outlet></router-outlet>
      </main>

      <footer>
        &copy; 2025 Platform Short URL. Privacy Policy.
      </footer>
    </div>
  `,
  styles: [`
    /* Make container a column flex so footer stays at bottom */
    .app-container {
      display: flex;
      flex-direction: column;
      min-height: 100vh; /* full viewport height */
    }

    header {
      background-color: rgba(26, 26, 26, 0.9);
      padding: 20px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.3);
      z-index: 10;
    }

    header h1 { margin: 0; font-size: 36px; letter-spacing: 1px; color: white; }
    nav { display: flex; align-items: center; gap: 25px; }
    nav a {
      color: white;
      text-decoration: none;
      font-weight: bold;
      font-size: 22px;
      padding: 8px 12px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }
    nav a:hover {
      color: #00d6bc;
      background-color: rgba(255,255,255,0.1);
      text-decoration: none;
    }

    /* Main content takes all available space */
    main {
      flex: 1;
    }

    footer {
      background-color: rgba(26,26,26,0.9);
      color: white;
      text-align: center;
      padding: 15px 0;
      box-shadow: 0 -2px 6px rgba(0,0,0,0.3);
    }
    .login-icon {
  font-size: 24px;
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.login-icon:hover {
  color: #00d6bc;
  background-color: rgba(255,255,255,0.1);
}

  `]
})
export class AppComponent {}
