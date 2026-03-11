import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ToastComponent } from './components/toast/toast.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ToastComponent],
  template: `
    @if (showLayout()) {
      <div class="app">
        <aside class="sidebar">
          <a routerLink="/" class="logo">
            <span class="logo-icon"></span>
            <span class="logo-text">Employee Manager</span>
          </a>
          <nav class="sidebar-nav">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-item">
              <span class="nav-icon">◫</span>
              <span>Dashboard</span>
            </a>
            <a routerLink="/employees" routerLinkActive="active" class="nav-item">
              <span class="nav-icon">☷</span>
              <span>Employees</span>
            </a>
            <a routerLink="/departments" routerLinkActive="active" class="nav-item">
              <span class="nav-icon">▦</span>
              <span>Departments</span>
            </a>
            <a routerLink="/add" routerLinkActive="active" class="nav-item nav-item-add">
              <span class="nav-icon">+</span>
              <span>Add Employee</span>
            </a>
            <button type="button" class="nav-item nav-item-logout" (click)="logout()">
              <span class="nav-icon">⎋</span>
              <span>Logout</span>
            </button>
          </nav>
        </aside>
        <main class="main">
          <router-outlet></router-outlet>
        </main>
      </div>
    } @else {
      <router-outlet></router-outlet>
    }
    <app-toast />
  `,
  styles: [`
    .app { min-height: 100vh; display: flex; }
    .sidebar {
      width: 220px;
      min-width: 220px;
      background: var(--card);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      padding: 1.5rem 0;
      box-shadow: var(--shadow-sm);
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      padding: 0 1.25rem 1.25rem;
      margin-bottom: 0.5rem;
      border-bottom: 1px solid var(--border);
      text-decoration: none;
      color: var(--text);
      font-weight: 600;
      font-size: 1rem;
    }
    .logo:hover { color: var(--accent); }
    .logo-icon {
      width: 28px;
      height: 28px;
      background: var(--accent);
      border-radius: 6px;
    }
    .logo-text { white-space: nowrap; }
    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 0 0.75rem;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      padding: 0.5rem 0.75rem;
      border-radius: var(--radius);
      color: var(--muted);
      text-decoration: none;
      font-weight: 500;
      font-size: 0.875rem;
      transition: background 0.12s, color 0.12s;
    }
    .nav-item:hover {
      background: var(--bg);
      color: var(--text);
    }
    .nav-item.active {
      background: var(--accent-light);
      color: var(--accent);
    }
    .nav-item-add {
      margin-top: 0.5rem;
      background: var(--accent-light);
      color: var(--accent);
    }
    .nav-item-add:hover {
      background: #dbeafe;
      color: var(--accent-hover);
    }
    .nav-item-add.active {
      background: #dbeafe;
      color: var(--accent);
    }
    .nav-icon {
      font-size: 1rem;
      width: 1.25rem;
      text-align: center;
      color: inherit;
    }
    .main {
      flex: 1;
      padding: 1.5rem 2rem;
      overflow-x: auto;
      min-width: 0;
    }
    @media (max-width: 768px) {
      .app { flex-direction: column; }
      .sidebar {
        width: 100%;
        min-width: 0;
        flex-direction: row;
        flex-wrap: wrap;
        padding: 0.75rem 1rem;
        gap: 0.5rem;
        border-right: none;
        border-bottom: 1px solid var(--border);
      }
      .logo { width: 100%; padding: 0 0 0.75rem; margin-bottom: 0.5rem; }
      .sidebar-nav { flex-direction: row; flex-wrap: wrap; padding: 0; gap: 0.5rem; width: 100%; }
      .nav-item { flex: 1; min-width: fit-content; }
      .nav-item-add { margin-top: 0; }
    }
    .nav-item-logout {
      margin-top: auto;
      color: var(--muted);
      background: none;
      border: none;
      cursor: pointer;
      text-align: left;
      width: 100%;
    }
    .nav-item-logout:hover {
      background: var(--danger-light);
      color: var(--danger);
    }
  `],
})
export class AppComponent {
  private router = inject(Router);
  private auth = inject(AuthService);

  showLayout(): boolean {
    return this.router.url.startsWith('/login') === false;
  }

  logout(): void {
    this.auth.logout();
  }
}
