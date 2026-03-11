import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { ToastService } from '../../services/toast.service';
import { Employee, PagedResult } from '../../models/employee';

const DEMO_EMPLOYEES: Employee[] = [
  { id: 1, name: 'John Doe', email: 'john@company.com', phone: '+1 555-0101', address: '123 Main St', department: 'Engineering', position: 'Developer', salary: 85000, hireDate: '2022-03-15', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@company.com', phone: '+1 555-0102', address: '456 Oak Ave', department: 'HR', position: 'Manager', salary: 92000, hireDate: '2021-06-01', status: 'Active' },
  { id: 3, name: 'Bob Wilson', email: 'bob@company.com', phone: '+1 555-0103', address: '789 Pine Rd', department: 'Sales', position: 'Sales Rep', salary: 65000, hireDate: '2023-01-10', status: 'Active' },
  { id: 4, name: 'Alice Brown', email: 'alice@company.com', phone: '+1 555-0104', department: 'Engineering', position: 'Senior Developer', salary: 110000, hireDate: '2020-09-20', status: 'Active' },
  { id: 5, name: 'Charlie Davis', email: 'charlie@company.com', phone: '+1 555-0105', address: '321 Elm St', department: 'Marketing', position: 'Content Lead', salary: 72000, hireDate: '2022-11-05', status: 'Inactive' },
];

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page-header">
      <h1>Employees</h1>
      <a routerLink="/add" class="btn btn-primary">Add Employee</a>
    </div>

    @if (demoMode) {
      <p class="demo-banner">Showing demo data. Start the .NET API on port 5000 for real data.</p>
    }

    <div class="toolbar">
      <input
        type="search"
        class="search-input"
        placeholder="Search by name, email, or ID..."
        [(ngModel)]="search"
        (input)="onSearchChange()"
      />
      <select class="filter-select" [(ngModel)]="departmentFilter" (change)="load()">
        <option value="">All departments</option>
        @for (d of departments; track d) {
          <option [value]="d">{{ d }}</option>
        }
      </select>
      <select class="filter-select" [(ngModel)]="positionFilter" (change)="load()">
        <option value="">All positions</option>
        @for (p of positions; track p) {
          <option [value]="p">{{ p }}</option>
        }
      </select>
      <select class="filter-select" [(ngModel)]="statusFilter" (change)="load()">
        <option value="">All statuses</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>
      <input type="date" class="filter-date" [(ngModel)]="joinDateFrom" (change)="load()" placeholder="From" title="Joining from" />
      <input type="date" class="filter-date" [(ngModel)]="joinDateTo" (change)="load()" placeholder="To" title="Joining to" />
      <select class="page-size-select" [(ngModel)]="pageSize" (change)="load()">
        <option [value]="5">5 per page</option>
        <option [value]="10">10 per page</option>
        <option [value]="25">25 per page</option>
        <option [value]="50">50 per page</option>
      </select>
    </div>

    @if (loading) {
      <p class="muted">Loading...</p>
    } @else if (error && (!pagedResult || pagedResult.items.length === 0)) {
      <p class="error">{{ error }}</p>
    } @else if (!pagedResult || pagedResult.items.length === 0) {
      <div class="empty">
        <p>No employees match your filters.</p>
        <button type="button" class="btn btn-secondary" (click)="clearFilters()">Clear filters</button>
      </div>
    } @else {
      <div class="table-wrap">
        <table class="emp-table">
          <thead>
            <tr>
              <th (click)="sort('id')" class="sortable">ID {{ sortIcon('id') }}</th>
              <th (click)="sort('name')" class="sortable">Name {{ sortIcon('name') }}</th>
              <th (click)="sort('email')" class="sortable">Email {{ sortIcon('email') }}</th>
              <th>Phone</th>
              <th (click)="sort('department')" class="sortable">Department {{ sortIcon('department') }}</th>
              <th (click)="sort('position')" class="sortable">Position {{ sortIcon('position') }}</th>
              <th (click)="sort('salary')" class="sortable">Salary {{ sortIcon('salary') }}</th>
              <th (click)="sort('hiredate')" class="sortable">Join Date {{ sortIcon('hiredate') }}</th>
              <th (click)="sort('status')" class="sortable">Status {{ sortIcon('status') }}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            @for (emp of pagedResult.items; track emp.id) {
              <tr>
                <td>{{ emp.id }}</td>
                <td><a [routerLink]="['/employee', emp.id]" class="link-name">{{ emp.name }}</a></td>
                <td>{{ emp.email }}</td>
                <td>{{ emp.phone || '—' }}</td>
                <td>{{ emp.department }}</td>
                <td>{{ emp.position }}</td>
                <td>{{ emp.salary != null ? (emp.salary | number:'1.0-0') + ' $' : '—' }}</td>
                <td>{{ emp.hireDate | date:'mediumDate' }}</td>
                <td><span class="badge" [class.badge-active]="emp.status === 'Active'" [class.badge-inactive]="emp.status !== 'Active'">{{ emp.status }}</span></td>
                <td class="actions">
                  <a [routerLink]="['/employee', emp.id]" class="btn btn-secondary">View</a>
                  <a [routerLink]="['/edit', emp.id]" class="btn btn-secondary">Edit</a>
                  <button type="button" class="btn btn-danger" (click)="delete(emp)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
      <div class="pagination">
        <button type="button" class="btn btn-secondary" [disabled]="page <= 1" (click)="goToPage(page - 1)">Previous</button>
        <span class="page-info">Page {{ page }} of {{ pagedResult.totalPages }} ({{ pagedResult.totalCount }} total)</span>
        <button type="button" class="btn btn-secondary" [disabled]="page >= pagedResult.totalPages" (click)="goToPage(page + 1)">Next</button>
      </div>
    }
  `,
  styles: [`
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .page-header h1 { margin: 0; font-size: 1.5rem; }
    .demo-banner {
      background: var(--accent-light);
      border: 1px solid var(--border);
      color: var(--accent);
      padding: 0.75rem 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }
    .toolbar {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 1rem;
      flex-wrap: wrap;
    }
    .search-input {
      flex: 1;
      min-width: 200px;
      padding: 0.5rem 0.75rem;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
    }
    .filter-select, .page-size-select {
      padding: 0.5rem 0.75rem;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
    }
    .filter-date {
      padding: 0.5rem 0.75rem;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
    }
    .link-name { color: var(--accent); text-decoration: none; }
    .link-name:hover { text-decoration: underline; }
    .badge { display: inline-block; padding: 0.2rem 0.5rem; border-radius: 6px; font-size: 0.8rem; font-weight: 600; }
    .badge-active { background: var(--success-light); color: var(--success); }
    .badge-inactive { background: var(--bg); color: var(--muted); }
    .muted { color: var(--muted); }
    .error { color: var(--danger); }
    .empty { text-align: center; padding: 3rem; color: var(--muted); }
    .empty .btn { margin-top: 1rem; }
    .table-wrap {
      background: var(--card);
      border-radius: 12px;
      border: 1px solid var(--border);
      overflow-x: auto;
    }
    .emp-table { width: 100%; border-collapse: collapse; }
    .emp-table th, .emp-table td { padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid var(--border); }
    .emp-table th { color: var(--muted); font-weight: 600; font-size: 0.85rem; }
    .emp-table th.sortable { cursor: pointer; user-select: none; }
    .emp-table th.sortable:hover { color: var(--accent); }
    .emp-table tr:last-child td { border-bottom: none; }
    .actions { display: flex; gap: 0.5rem; justify-content: flex-end; }
    .actions .btn { padding: 0.4rem 0.8rem; font-size: 0.9rem; }
    .pagination {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-top: 1rem;
    }
    .page-info { color: var(--muted); font-size: 0.9rem; }
  `],
})
export class EmployeeListComponent implements OnInit {
  pagedResult: PagedResult<Employee> = { items: [], totalCount: 0, page: 1, pageSize: 10, totalPages: 0 };
  departments: string[] = [];
  positions: string[] = [];
  search = '';
  departmentFilter = '';
  positionFilter = '';
  statusFilter = '';
  joinDateFrom = '';
  joinDateTo = '';
  page = 1;
  pageSize = 10;
  sortBy = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';
  loading = true;
  error = '';
  demoMode = false;
  private searchDebounce?: ReturnType<typeof setTimeout>;

  constructor(
    private service: EmployeeService,
    private toast: ToastService,
  ) {}

  ngOnInit() {
    if (!this.demoMode) {
      this.service.getDepartmentNames().subscribe({ next: (d) => (this.departments = d), error: () => {} });
      this.service.getPositionNames().subscribe({ next: (p) => (this.positions = p), error: () => {} });
    }
    this.load();
  }

  onSearchChange() {
    clearTimeout(this.searchDebounce);
    this.searchDebounce = setTimeout(() => {
      this.page = 1;
      this.load();
    }, 300);
  }

  load() {
    this.loading = true;
    this.error = '';
    if (this.demoMode) {
      this.applyDemoPaging();
      this.loading = false;
      return;
    }
    this.service.getPaged({
      search: this.search || undefined,
      department: this.departmentFilter || undefined,
      position: this.positionFilter || undefined,
      status: this.statusFilter || undefined,
      joinDateFrom: this.joinDateFrom || undefined,
      joinDateTo: this.joinDateTo || undefined,
      sortBy: this.sortBy,
      sortOrder: this.sortOrder,
      page: this.page,
      pageSize: this.pageSize,
    }).subscribe({
      next: (res) => {
        this.pagedResult = res;
        this.loading = false;
      },
      error: () => {
        this.demoMode = true;
        this.pagedResult = {
          items: [...DEMO_EMPLOYEES],
          totalCount: DEMO_EMPLOYEES.length,
          page: 1,
          pageSize: this.pageSize,
          totalPages: Math.ceil(DEMO_EMPLOYEES.length / this.pageSize),
        };
        this.departments = [...new Set(DEMO_EMPLOYEES.map((e) => e.department))].sort();
        this.positions = [...new Set(DEMO_EMPLOYEES.map((e) => e.position))].sort();
        this.loading = false;
      },
    });
  }

  private applyDemoPaging() {
    let items = [...DEMO_EMPLOYEES];
    const s = this.search?.toLowerCase().trim();
    if (s) {
      items = items.filter(
        (e) =>
          e.name.toLowerCase().includes(s) ||
          e.email.toLowerCase().includes(s) ||
          e.department.toLowerCase().includes(s) ||
          e.position.toLowerCase().includes(s)
      );
    }
    if (this.departmentFilter) {
      items = items.filter((e) => e.department === this.departmentFilter);
    }
    if (this.positionFilter) {
      items = items.filter((e) => e.position === this.positionFilter);
    }
    if (this.statusFilter) {
      items = items.filter((e) => e.status === this.statusFilter);
    }
    if (this.joinDateFrom) {
      const from = new Date(this.joinDateFrom).getTime();
      items = items.filter((e) => new Date(e.hireDate).getTime() >= from);
    }
    if (this.joinDateTo) {
      const to = new Date(this.joinDateTo).getTime();
      items = items.filter((e) => new Date(e.hireDate).getTime() <= to);
    }
    const cmp = (a: Employee, b: Employee) => {
      const mul = this.sortOrder === 'asc' ? 1 : -1;
      const key = this.sortBy as keyof Employee;
      let va = a[key];
      let vb = b[key];
      if (key === 'hireDate') {
        va = (a.hireDate as unknown) as string;
        vb = (b.hireDate as unknown) as string;
      }
      if (va == null && vb == null) return 0;
      if (va == null) return mul;
      if (vb == null) return -mul;
      if (typeof va === 'string' && typeof vb === 'string') return mul * va.localeCompare(vb);
      if (typeof va === 'number' && typeof vb === 'number') return mul * (va - vb);
      return 0;
    };
    items.sort(cmp);
    const total = items.length;
    const start = (this.page - 1) * this.pageSize;
    this.pagedResult = {
      items: items.slice(start, start + this.pageSize),
      totalCount: total,
      page: this.page,
      pageSize: this.pageSize,
      totalPages: Math.ceil(total / this.pageSize) || 1,
    };
  }

  sort(column: string) {
    if (this.sortBy === column) this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    else {
      this.sortBy = column;
      this.sortOrder = 'asc';
    }
    this.page = 1;
    this.load();
  }

  sortIcon(column: string): string {
    if (this.sortBy !== column) return '↕';
    return this.sortOrder === 'asc' ? '↑' : '↓';
  }

  goToPage(p: number) {
    this.page = p;
    this.load();
  }

  clearFilters() {
    this.search = '';
    this.departmentFilter = '';
    this.positionFilter = '';
    this.statusFilter = '';
    this.joinDateFrom = '';
    this.joinDateTo = '';
    this.page = 1;
    this.load();
  }

  delete(emp: Employee) {
    if (!confirm(`Delete ${emp.name}?`)) return;
    if (this.demoMode) {
      this.pagedResult = {
        ...this.pagedResult,
        items: this.pagedResult.items.filter((e) => e.id !== emp.id),
        totalCount: this.pagedResult.totalCount - 1,
      };
      this.toast.info('Deleted (demo mode).');
      return;
    }
    this.service.delete(emp.id).subscribe({
      next: () => {
        this.toast.success('Employee deleted.');
        this.load();
      },
      error: () => this.toast.error('Failed to delete.'),
    });
  }
}
