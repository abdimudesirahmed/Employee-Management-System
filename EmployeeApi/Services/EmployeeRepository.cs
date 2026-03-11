using EmployeeApi.Models;

namespace EmployeeApi.Services;

public class EmployeeRepository : IEmployeeRepository
{
    private readonly List<Employee> _employees = new();
    private int _nextId = 1;

    public EmployeeRepository()
    {
        _employees.AddRange(new[]
        {
            new Employee { Id = _nextId++, Name = "John Doe", Email = "john@company.com", Phone = "+1 555-0101", Address = "123 Main St", Department = "Engineering", Position = "Developer", Salary = 85000, HireDate = new DateTime(2022, 3, 15), Status = "Active" },
            new Employee { Id = _nextId++, Name = "Jane Smith", Email = "jane@company.com", Phone = "+1 555-0102", Address = "456 Oak Ave", Department = "HR", Position = "Manager", Salary = 92000, HireDate = new DateTime(2021, 6, 1), Status = "Active" },
            new Employee { Id = _nextId++, Name = "Bob Wilson", Email = "bob@company.com", Phone = "+1 555-0103", Address = "789 Pine Rd", Department = "Sales", Position = "Sales Rep", Salary = 65000, HireDate = new DateTime(2023, 1, 10), Status = "Active" },
            new Employee { Id = _nextId++, Name = "Alice Brown", Email = "alice@company.com", Phone = "+1 555-0104", Department = "Engineering", Position = "Senior Developer", Salary = 110000, HireDate = new DateTime(2020, 9, 20), Status = "Active" },
            new Employee { Id = _nextId++, Name = "Charlie Davis", Email = "charlie@company.com", Phone = "+1 555-0105", Address = "321 Elm St", Department = "Marketing", Position = "Content Lead", Salary = 72000, HireDate = new DateTime(2022, 11, 5), Status = "Inactive" },
        });
    }

    public PagedResult<Employee> GetPaged(string? search, string? department, string? position, string? status,
        DateTime? joinDateFrom, DateTime? joinDateTo, string? sortBy, string? sortOrder, int page, int pageSize)
    {
        var query = _employees.AsEnumerable();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var s = search.Trim();
            if (int.TryParse(s, out var id))
                query = query.Where(e => e.Id == id);
            else
            {
                var sl = s.ToLowerInvariant();
                query = query.Where(e =>
                    e.Name.Contains(sl, StringComparison.OrdinalIgnoreCase) ||
                    (e.Email?.Contains(sl, StringComparison.OrdinalIgnoreCase) ?? false) ||
                    e.Department.Contains(sl, StringComparison.OrdinalIgnoreCase) ||
                    e.Position.Contains(sl, StringComparison.OrdinalIgnoreCase));
            }
        }

        if (!string.IsNullOrWhiteSpace(department))
            query = query.Where(e => e.Department.Equals(department, StringComparison.OrdinalIgnoreCase));
        if (!string.IsNullOrWhiteSpace(position))
            query = query.Where(e => e.Position.Equals(position, StringComparison.OrdinalIgnoreCase));
        if (!string.IsNullOrWhiteSpace(status))
            query = query.Where(e => e.Status.Equals(status, StringComparison.OrdinalIgnoreCase));
        if (joinDateFrom.HasValue)
            query = query.Where(e => e.HireDate.Date >= joinDateFrom.Value.Date);
        if (joinDateTo.HasValue)
            query = query.Where(e => e.HireDate.Date <= joinDateTo.Value.Date);

        var sort = (sortBy ?? "name").ToLowerInvariant();
        var order = (sortOrder ?? "asc").ToLowerInvariant();
        query = sort switch
        {
            "id" => order == "desc" ? query.OrderByDescending(e => e.Id) : query.OrderBy(e => e.Id),
            "email" => order == "desc" ? query.OrderByDescending(e => e.Email) : query.OrderBy(e => e.Email),
            "department" => order == "desc" ? query.OrderByDescending(e => e.Department) : query.OrderBy(e => e.Department),
            "position" => order == "desc" ? query.OrderByDescending(e => e.Position) : query.OrderBy(e => e.Position),
            "hiredate" => order == "desc" ? query.OrderByDescending(e => e.HireDate) : query.OrderBy(e => e.HireDate),
            "salary" => order == "desc" ? query.OrderByDescending(e => e.Salary ?? 0) : query.OrderBy(e => e.Salary ?? 0),
            "status" => order == "desc" ? query.OrderByDescending(e => e.Status) : query.OrderBy(e => e.Status),
            _ => order == "desc" ? query.OrderByDescending(e => e.Name) : query.OrderBy(e => e.Name),
        };

        var totalCount = query.Count();
        var items = query.Skip((page - 1) * pageSize).Take(pageSize).ToList();
        return new PagedResult<Employee> { Items = items, TotalCount = totalCount, Page = page, PageSize = pageSize };
    }

    public List<Employee> GetAll() => _employees.ToList();
    public Employee? GetById(int id) => _employees.FirstOrDefault(e => e.Id == id);

    public Employee Add(Employee employee)
    {
        if (string.IsNullOrWhiteSpace(employee.Status)) employee.Status = "Active";
        employee.Id = _nextId++;
        _employees.Add(employee);
        return employee;
    }

    public Employee? Update(int id, Employee employee)
    {
        var existing = GetById(id);
        if (existing == null) return null;
        existing.Name = employee.Name;
        existing.Email = employee.Email;
        existing.Phone = employee.Phone;
        existing.Address = employee.Address;
        existing.Department = employee.Department;
        existing.Position = employee.Position;
        existing.Salary = employee.Salary;
        existing.HireDate = employee.HireDate;
        existing.Status = employee.Status;
        existing.ProfilePhotoUrl = employee.ProfilePhotoUrl;
        return existing;
    }

    public bool Delete(int id)
    {
        var emp = GetById(id);
        if (emp == null) return false;
        _employees.Remove(emp);
        return true;
    }

    public List<string> GetDepartmentNames() => _employees.Select(e => e.Department).Distinct().OrderBy(d => d).ToList();
    public List<string> GetPositionNames() => _employees.Select(e => e.Position).Distinct().OrderBy(p => p).ToList();

    public DashboardStats GetDashboardStats()
    {
        var all = _employees.ToList();
        var departments = all.Select(e => e.Department).Distinct().OrderBy(d => d).ToList();
        return new DashboardStats
        {
            TotalEmployees = all.Count,
            TotalDepartments = departments.Count,
            ActiveEmployees = all.Count(e => e.Status.Equals("Active", StringComparison.OrdinalIgnoreCase)),
            InactiveEmployees = all.Count(e => e.Status.Equals("Inactive", StringComparison.OrdinalIgnoreCase)),
            RecentlyAdded = all.OrderByDescending(e => e.HireDate).Take(5).ToList(),
            EmployeesByDepartment = all.GroupBy(e => e.Department).Select(g => new DepartmentCount { DepartmentName = g.Key, Count = g.Count() }).OrderByDescending(x => x.Count).ToList()
        };
    }
}
