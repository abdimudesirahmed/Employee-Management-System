import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { ToastService } from '../../services/toast.service';
import { EmployeeInput } from '../../models/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="page-header">
      <h1>{{ isEdit ? 'Edit Employee' : 'Add Employee' }}</h1>
      <a routerLink="/employees" class="btn btn-secondary">Back to list</a>
    </div>

    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-card">
      <div class="form-row">
        <div class="form-group">
          <label>Name</label>
          <input formControlName="name" type="text" placeholder="Full name" />
          @if (form.get('name')?.invalid && form.get('name')?.touched) {
            <span class="field-error">Name is required.</span>
          }
        </div>
        <div class="form-group">
          <label>Email</label>
          <input formControlName="email" type="email" placeholder="email@company.com" />
          @if (form.get('email')?.invalid && form.get('email')?.touched) {
            <span class="field-error">{{ form.get('email')?.errors?.['email'] ? 'Invalid email.' : 'Email is required.' }}</span>
          }
        </div>
      </div>
      <div class="form-group">
        <label>Address</label>
        <input formControlName="address" type="text" placeholder="Street, City" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Phone</label>
          <input formControlName="phone" type="tel" placeholder="+1 555-0100" />
        </div>
        <div class="form-group">
          <label>Salary ($)</label>
          <input formControlName="salary" type="number" min="0" step="1000" placeholder="Optional" />
          @if (form.get('salary')?.invalid && form.get('salary')?.touched) {
            <span class="field-error">Must be a positive number.</span>
          }
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Department</label>
          <select formControlName="department">
            <option value="">Select...</option>
            @for (d of departmentNames; track d) {
              <option [value]="d">{{ d }}</option>
            }
          </select>
          @if (form.get('department')?.invalid && form.get('department')?.touched) {
            <span class="field-error">Department is required.</span>
          }
        </div>
        <div class="form-group">
          <label>Position</label>
          <input formControlName="position" type="text" placeholder="Job title" />
          @if (form.get('position')?.invalid && form.get('position')?.touched) {
            <span class="field-error">Position is required.</span>
          }
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Date of Joining</label>
          <input formControlName="hireDate" type="date" />
          @if (form.get('hireDate')?.invalid && form.get('hireDate')?.touched) {
            <span class="field-error">Hire date is required.</span>
          }
        </div>
        <div class="form-group">
          <label>Status</label>
          <select formControlName="status">
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>Profile Photo URL</label>
        <input formControlName="profilePhotoUrl" type="url" placeholder="https://..." />
      </div>
      @if (error) {
        <p class="error">{{ error }}</p>
      }
      <div class="form-actions">
        <button type="submit" class="btn btn-primary" [disabled]="form.invalid || saving">
          {{ saving ? 'Saving...' : (isEdit ? 'Update' : 'Add') }}
        </button>
        <a routerLink="/employees" class="btn btn-secondary">Cancel</a>
      </div>
    </form>
  `,
  styles: [`
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .page-header h1 { margin: 0; font-size: 1.5rem; }
    .form-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.5rem;
      max-width: 560px;
    }
    .field-error { color: var(--danger); font-size: 0.85rem; margin-top: 0.25rem; display: block; }
    .error { color: var(--danger); margin-bottom: 1rem; }
    .form-actions { display: flex; gap: 0.75rem; margin-top: 1.25rem; }
  `],
})
export class EmployeeFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  id?: number;
  saving = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private toast: ToastService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  departmentNames: string[] = ['Engineering', 'HR', 'Sales', 'Marketing', 'Support'];

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      address: [''],
      department: ['', Validators.required],
      position: ['', Validators.required],
      salary: [null as number | null, [Validators.min(0)]],
      hireDate: ['', Validators.required],
      status: ['Active'],
      profilePhotoUrl: [''],
    });

    this.service.getDepartmentNames().subscribe({
      next: (d) => (this.departmentNames = d.length ? d : this.departmentNames),
      error: () => {},
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.id = +idParam;
      this.service.getById(this.id).subscribe({
        next: (emp) => {
          this.form.patchValue({
            name: emp.name,
            email: emp.email,
            phone: emp.phone ?? '',
            address: emp.address ?? '',
            department: emp.department,
            position: emp.position,
            salary: emp.salary ?? null,
            hireDate: emp.hireDate?.toString().slice(0, 10) ?? '',
            status: emp.status ?? 'Active',
            profilePhotoUrl: emp.profilePhotoUrl ?? '',
          });
        },
        error: () => {
          this.error = 'Employee not found.';
          this.toast.error('Employee not found.');
        },
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;
    const raw = this.form.getRawValue();
    const value: EmployeeInput = {
      name: raw.name,
      email: raw.email,
      phone: raw.phone || undefined,
      address: raw.address || undefined,
      department: raw.department,
      position: raw.position,
      salary: raw.salary != null && raw.salary !== '' ? Number(raw.salary) : undefined,
      hireDate: raw.hireDate,
      status: raw.status || 'Active',
      profilePhotoUrl: raw.profilePhotoUrl || undefined,
    };
    this.saving = true;
    this.error = '';

    const req =
      this.isEdit && this.id
        ? this.service.update(this.id, value)
        : this.service.create(value);

    req.subscribe({
      next: () => {
        this.toast.success(this.isEdit ? 'Employee updated.' : 'Employee added.');
        this.router.navigate(['/employees']);
      },
      error: () => {
        this.error = 'Failed to save. Is the API running?';
        this.toast.error('Failed to save.');
        this.saving = false;
      },
    });
  }
}
