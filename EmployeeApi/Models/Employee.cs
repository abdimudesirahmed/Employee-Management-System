namespace EmployeeApi.Models;

public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public string? Address { get; set; }
    public string Department { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;
    public decimal? Salary { get; set; }
    public DateTime HireDate { get; set; }
    public string Status { get; set; } = "Active"; // Active | Inactive
    public string? ProfilePhotoUrl { get; set; }
}
