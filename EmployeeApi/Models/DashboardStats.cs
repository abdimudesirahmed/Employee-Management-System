namespace EmployeeApi.Models;

public class DashboardStats
{
    public int TotalEmployees { get; set; }
    public int TotalDepartments { get; set; }
    public int ActiveEmployees { get; set; }
    public int InactiveEmployees { get; set; }
    public List<Employee> RecentlyAdded { get; set; } = new();
    public List<DepartmentCount> EmployeesByDepartment { get; set; } = new();
}

public class DepartmentCount
{
    public string DepartmentName { get; set; } = string.Empty;
    public int Count { get; set; }
}
