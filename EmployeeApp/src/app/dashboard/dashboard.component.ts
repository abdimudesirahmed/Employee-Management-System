import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../services/dashboard.service';
import { DashboardStats } from '../models/dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <h1>Dashboard</h1>
    </div>

    @if (loading) {
      <p class="muted">Loading...</p>
    } @else if (error) {
      <p class="error">{{ error }}</p>
    } @else if (stats) {
      <div class="stats-grid">
        <div class="stat-card">
          <span class="stat-value">{{ stats.totalEmployees }}</span>
          <span class="stat-label">Total Employees</span>
        </div>
        <div class="stat-card">
          <span class="stat-value">{{ stats.totalDepartments }}</span>
          <span class="stat-label">Departments</span>
        </div>
        <div class="stat-card stat-active">
          <span class="stat-value">{{ stats.activeEmployees }}</span>
          <span class="stat-label">Active</span>
        </div>
        <div class="stat-card stat-inactive">
          <span class="stat-value">{{ stats.inactiveEmployees }}</span>
          <span class="stat-label">Inactive</span>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="panel">
          <h2>Employees by Department</h2>
          <ul class="dept-list">
            @for (d of stats.employeesByDepartment; track d.departmentName) {
              <li>
                <span class="dept-name">{{ d.departmentName }}</span>
                <span class="dept-count">{{ d.count }}</span>
              </li>
            }
          </ul>
        </div>
        <div class="panel">
          <h2>Recently Joined</h2>
          <ul class="recent-list">
            @for (emp of stats.recentlyAdded; track emp.id) {
              <li>
                <a [routerLink]="['/employee', emp.id]">{{ emp.name }}</a>
                <span class="recent-meta">{{ emp.department }} · {{ emp.hireDate | date:'shortDate' }}</span>
              </li>
            }
          </ul>
        </div>
      </div>
    }
  `,
  styles: [`
    .page-header { margin-bottom: 1.5rem; }
    .page-header h1 { margin: 0; font-size: 1.5rem; }
    .muted { color: var(--muted); }
    .error { color: var(--danger); }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .stat-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      box-shadow: var(--shadow-sm);
    }
    .stat-value { font-size: 1.75rem; font-weight: 700; color: var(--text); }
    .stat-label { font-size: 0.85rem; color: var(--muted); }
    .stat-active .stat-value { color: var(--success); }
    .stat-inactive .stat-value { color: var(--muted); }
    .dashboard-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    @media (max-width: 700px) { .dashboard-grid { grid-template-columns: 1fr; } }
    .panel {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1.25rem;
      box-shadow: var(--shadow-sm);
    }
    .panel h2 { margin: 0 0 1rem 0; font-size: 1rem; color: var(--muted); }
    .dept-list, .recent-list { list-style: none; margin: 0; padding: 0; }
    .dept-list li, .recent-list li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem 0;
      border-bottom: 1px solid var(--border);
    }
    .dept-list li:last-child, .recent-list li:last-child { border-bottom: none; }
    .dept-name, .recent-list a { color: var(--text); }
    .recent-list a { text-decoration: none; }
    .recent-list a:hover { color: var(--accent); }
    .dept-count { color: var(--muted); font-weight: 600; }
    .recent-meta { font-size: 0.85rem; color: var(--muted); }
  `],
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  loading = true;
  error = '';

  constructor(private dashboard: DashboardService) {}

  ngOnInit() {
    this.dashboard.getStats().subscribe({
      next: (s) => {
        this.stats = s;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load dashboard.';
        this.loading = false;
      },
    });
  }
}
