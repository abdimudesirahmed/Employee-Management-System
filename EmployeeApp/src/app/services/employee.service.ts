import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee, EmployeeInput, PagedResult, EmployeeListParams } from '../models/employee';

const API = 'http://localhost:5000/api/employees';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  constructor(private http: HttpClient) {}

  getPaged(params: EmployeeListParams = {}): Observable<PagedResult<Employee>> {
    const q = new URLSearchParams();
    if (params.search) q.set('search', params.search);
    if (params.department) q.set('department', params.department);
    if (params.position) q.set('position', params.position);
    if (params.status) q.set('status', params.status);
    if (params.joinDateFrom) q.set('joinDateFrom', params.joinDateFrom);
    if (params.joinDateTo) q.set('joinDateTo', params.joinDateTo);
    if (params.sortBy) q.set('sortBy', params.sortBy);
    if (params.sortOrder) q.set('sortOrder', params.sortOrder);
    if (params.page != null) q.set('page', String(params.page));
    if (params.pageSize != null) q.set('pageSize', String(params.pageSize));
    const query = q.toString();
    return this.http.get<PagedResult<Employee>>(query ? `${API}?${query}` : API);
  }

  getDepartmentNames(): Observable<string[]> {
    return this.http.get<string[]>(`${API}/departments`);
  }

  getPositionNames(): Observable<string[]> {
    return this.http.get<string[]>(`${API}/positions`);
  }

  getById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${API}/${id}`);
  }

  create(employee: EmployeeInput): Observable<Employee> {
    return this.http.post<Employee>(API, employee);
  }

  update(id: number, employee: EmployeeInput): Observable<Employee> {
    return this.http.put<Employee>(`${API}/${id}`, employee);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API}/${id}`);
  }
}
