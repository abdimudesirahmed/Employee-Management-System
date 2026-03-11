import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <a routerLink="/employees" class="btn btn-secondary">← Back to list</a>
      @if (employee) {
        <a [routerLink]="['/edit', employee.id]" class="btn btn-primary">Edit</a>
      }
    </div>

    @if (loading) {
      <p class="muted">Loading...</p>
    } @else if (error) {
      <p class="error">{{ error }}</p>
    } @else if (employee) {
      <div class="profile-card">
        <div class="profile-header">
          @if (employee.profilePhotoUrl) {
            <img [src]="employee.profilePhotoUrl" alt="" class="profile-photo" />
          } @else {
            <div class="profile-photo-placeholder">{{ initials }}</div>
          }
          <div class="profile-title">
            <h1>{{ employee.name }}</h1>
            <span class="badge" [class.badge-active]="employee.status === 'Active'" [class.badge-inactive]="employee.status === 'Inactive'">{{ employee.status }}</span>
            <p class="meta">{{ employee.position }} · {{ employee.department }}</p>
          </div>
        </div>
        <div class="profile-sections">
          <section>
            <h2>Personal Information</h2>
            <dl>
              <dt>Employee ID</dt><dd>{{ employee.id }}</dd>
              <dt>Email</dt><dd><a [href]="'mailto:' + employee.email">{{ employee.email }}</a></dd>
              <dt>Phone</dt><dd>{{ employee.phone || '—' }}</dd>
              <dt>Address</dt><dd>{{ employee.address || '—' }}</dd>
            </dl>
          </section>
          <section>
            <h2>Job Information</h2>
            <dl>
              <dt>Department</dt><dd>{{ employee.department }}</dd>
              <dt>Position</dt><dd>{{ employee.position }}</dd>
              <dt>Date of Joining</dt><dd>{{ employee.hireDate | date:'longDate' }}</dd>
              <dt>Salary</dt><dd>{{ employee.salary != null ? (employee.salary | number:'1.0-0') + ' $' : '—' }}</dd>
            </dl>
          </section>
        </div>
      </div>
    }
  `,
  styles: [`
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .muted { color: var(--muted); }
    .error { color: var(--danger); }
    .profile-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
    }
    .profile-header {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      padding: 1.5rem;
      border-bottom: 1px solid var(--border);
    }
    .profile-photo {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      object-fit: cover;
    }
    .profile-photo-placeholder {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: var(--accent);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: 700;
    }
    .profile-title h1 { margin: 0 0 0.25rem 0; font-size: 1.5rem; }
    .profile-title .badge {
      display: inline-block;
      padding: 0.2rem 0.5rem;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .badge-active { background: var(--success-light); color: var(--success); }
    .badge-inactive { background: var(--bg); color: var(--muted); }
    .profile-title .meta { margin: 0.5rem 0 0 0; color: var(--muted); font-size: 0.9rem; }
    .profile-sections { padding: 1.5rem; }
    .profile-sections section { margin-bottom: 1.5rem; }
    .profile-sections section:last-child { margin-bottom: 0; }
    .profile-sections h2 { margin: 0 0 0.75rem 0; font-size: 0.9rem; color: var(--muted); }
    dl { margin: 0; display: grid; grid-template-columns: 140px 1fr; gap: 0.5rem 1rem; }
    dt { color: var(--muted); font-size: 0.9rem; }
    dd { margin: 0; }
    dd a { color: var(--accent); }
  `],
})
export class EmployeeDetailComponent implements OnInit {
  employee: Employee | null = null;
  loading = true;
  error = '';
  initials = '';

  constructor(
    private route: ActivatedRoute,
    private service: EmployeeService,
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.loading = false;
      return;
    }
    this.service.getById(+id).subscribe({
      next: (emp) => {
        this.employee = emp;
        this.initials = emp.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
        this.loading = false;
      },
      error: () => {
        this.error = 'Employee not found.';
        this.loading = false;
      },
    });
  }
}
