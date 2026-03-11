export interface Employee {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  department: string;
  position: string;
  salary?: number;
  hireDate: string;
  status: string;
  profilePhotoUrl?: string;
}

export interface EmployeeInput {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  department: string;
  position: string;
  salary?: number;
  hireDate: string;
  status?: string;
  profilePhotoUrl?: string;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface EmployeeListParams {
  search?: string;
  department?: string;
  position?: string;
  status?: string;
  joinDateFrom?: string;
  joinDateTo?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}
