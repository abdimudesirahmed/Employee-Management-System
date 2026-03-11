using EmployeeApi.Models;

namespace EmployeeApi.Services;

public interface IEmployeeRepository
{
    PagedResult<Employee> GetPaged(string? search, string? department, string? position, string? status,
        DateTime? joinDateFrom, DateTime? joinDateTo, string? sortBy, string? sortOrder, int page, int pageSize);
    List<Employee> GetAll();
    Employee? GetById(int id);
    Employee Add(Employee employee);
    Employee? Update(int id, Employee employee);
    bool Delete(int id);
    List<string> GetDepartmentNames();
    List<string> GetPositionNames();
    DashboardStats GetDashboardStats();
}
