import { Employee } from './employee';

export interface DashboardStats {
  totalEmployees: number;
  totalDepartments: number;
  activeEmployees: number;
  inactiveEmployees: number;
  recentlyAdded: Employee[];
  employeesByDepartment: DepartmentCount[];
}

export interface DepartmentCount {
  departmentName: string;
  count: number;
}
