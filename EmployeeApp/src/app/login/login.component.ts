import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="login-page">
      <div class="login-card">
        <div class="login-header">
          <span class="login-logo"></span>
          <h1>Employee Manager</h1>
          <p class="login-subtitle">Admin sign in</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="login-form">
          <div class="form-group">
            <label>Username</label>
            <input formControlName="username" type="text" placeholder="Admin username" autocomplete="username" />
            @if (form.get('username')?.invalid && form.get('username')?.touched) {
              <span class="field-error">Required.</span>
            }
          </div>
          <div class="form-group">
            <label>Password</label>
            <input formControlName="password" type="password" placeholder="Password" autocomplete="current-password" />
            @if (form.get('password')?.invalid && form.get('password')?.touched) {
              <span class="field-error">Required.</span>
            }
          </div>
          @if (error) {
            <p class="error-msg">{{ error }}</p>
          }
          <button type="submit" class="btn btn-primary btn-block" [disabled]="form.invalid || loading">
            {{ loading ? 'Signing in...' : 'Sign in' }}
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      background: var(--bg);
    }
    .login-card {
      width: 100%;
      max-width: 380px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 2rem;
      box-shadow: var(--shadow);
    }
    .login-header {
      text-align: center;
      margin-bottom: 1.5rem;
    }
    .login-logo {
      display: inline-block;
      width: 48px;
      height: 48px;
      background: var(--accent);
      border-radius: 10px;
      margin-bottom: 1rem;
    }
    .login-header h1 {
      margin: 0 0 0.25rem 0;
      font-size: 1.35rem;
      font-weight: 600;
      color: var(--text);
    }
    .login-subtitle {
      margin: 0;
      font-size: 0.875rem;
      color: var(--muted);
    }
    .login-form .form-group {
      margin-bottom: 1rem;
    }
    .field-error {
      display: block;
      font-size: 0.8rem;
      color: var(--danger);
      margin-top: 0.25rem;
    }
    .error-msg {
      color: var(--danger);
      font-size: 0.875rem;
      margin: 0 0 1rem 0;
    }
    .btn-block {
      width: 100%;
      padding: 0.65rem;
      margin-top: 0.25rem;
    }
  `],
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  error = '';

  private returnUrl = '/';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.auth.login(this.form.value.username, this.form.value.password).subscribe({
      next: () => {
        this.router.navigateByUrl(this.returnUrl);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Invalid username or password.';
      },
    });
  }
}
