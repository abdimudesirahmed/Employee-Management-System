import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department } from '../models/department';

const API = 'http://localhost:5000/api/departments';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<Department[]> {
    return this.http.get<Department[]>(API);
  }

  getById(id: number): Observable<Department> {
    return this.http.get<Department>(`${API}/${id}`);
  }

  create(department: { name: string; description?: string }): Observable<Department> {
    return this.http.post<Department>(API, department);
  }

  update(id: number, department: { name: string; description?: string }): Observable<Department> {
    return this.http.put<Department>(`${API}/${id}`, department);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/${id}`);
  }
}
