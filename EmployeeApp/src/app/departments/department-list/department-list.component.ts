import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService } from '../../services/department.service';
import { ToastService } from '../../services/toast.service';
import { Department } from '../../models/department';

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <h1>Departments</h1>
      <button type="button" class="btn btn-primary" (click)="openAdd()">Create Department</button>
    </div>

    @if (loading) {
      <p class="muted">Loading...</p>
    } @else if (error) {
      <p class="error">{{ error }}</p>
    } @else {
      <div class="table-wrap">
        <table class="emp-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            @for (d of departments; track d.id) {
              <tr>
                <td>{{ d.name }}</td>
                <td>{{ d.description || '—' }}</td>
                <td class="actions">
                  <button type="button" class="btn btn-secondary" (click)="openEdit(d)">Edit</button>
                  <button type="button" class="btn btn-danger" (click)="delete(d)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }

    @if (showModal) {
      <div class="modal-backdrop" (click)="closeModal()"></div>
      <div class="modal">
        <h2>{{ editingId ? 'Edit Department' : 'Create Department' }}</h2>
        <form (ngSubmit)="save()">
          <div class="form-group">
            <label>Name</label>
            <input [(ngModel)]="formName" name="name" type="text" required />
          </div>
          <div class="form-group">
            <label>Description</label>
            <input [(ngModel)]="formDesc" name="description" type="text" />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-secondary" (click)="closeModal()">Cancel</button>
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
    }
  `,
  styles: [`
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .page-header h1 { margin: 0; font-size: 1.5rem; }
    .muted { color: var(--muted); }
    .error { color: var(--danger); }
    .table-wrap { background: var(--card); border-radius: 12px; border: 1px solid var(--border); overflow: hidden; }
    .emp-table { width: 100%; border-collapse: collapse; }
    .emp-table th, .emp-table td { padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid var(--border); }
    .emp-table th { color: var(--muted); font-weight: 600; font-size: 0.85rem; }
    .emp-table tr:last-child td { border-bottom: none; }
    .actions { display: flex; gap: 0.5rem; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; }
    .modal {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.5rem;
      z-index: 1001;
      min-width: 320px;
    }
    .modal h2 { margin: 0 0 1rem 0; font-size: 1.25rem; }
    .modal-actions { display: flex; gap: 0.75rem; margin-top: 1rem; }
  `],
})
export class DepartmentListComponent implements OnInit {
  departments: Department[] = [];
  loading = true;
  error = '';
  showModal = false;
  editingId: number | null = null;
  formName = '';
  formDesc = '';

  constructor(
    private service: DepartmentService,
    private toast: ToastService,
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe({
      next: (list) => {
        this.departments = list;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load departments.';
        this.loading = false;
      },
    });
  }

  openAdd() {
    this.editingId = null;
    this.formName = '';
    this.formDesc = '';
    this.showModal = true;
  }

  openEdit(d: Department) {
    this.editingId = d.id;
    this.formName = d.name;
    this.formDesc = d.description ?? '';
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  save() {
    if (!this.formName.trim()) return;
    const payload = { name: this.formName.trim(), description: this.formDesc.trim() || undefined };
    if (this.editingId != null) {
      this.service.update(this.editingId, payload).subscribe({
        next: () => {
          this.toast.success('Department updated.');
          this.closeModal();
          this.load();
        },
        error: () => this.toast.error('Failed to update.'),
      });
    } else {
      this.service.create(payload).subscribe({
        next: () => {
          this.toast.success('Department created.');
          this.closeModal();
          this.load();
        },
        error: () => this.toast.error('Failed to create.'),
      });
    }
  }

  delete(d: Department) {
    if (!confirm(`Delete department "${d.name}"?`)) return;
    this.service.delete(d.id).subscribe({
      next: () => {
        this.toast.success('Department deleted.');
        this.load();
      },
      error: () => this.toast.error('Failed to delete.'),
    });
  }
}
