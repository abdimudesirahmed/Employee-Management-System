using EmployeeApi.Models;

namespace EmployeeApi.Services;

public class DepartmentRepository : IDepartmentRepository
{
    private readonly List<Department> _departments = new();
    private int _nextId = 1;

    public DepartmentRepository()
    {
        foreach (var name in new[] { "Engineering", "HR", "Sales", "Marketing", "Support" })
            _departments.Add(new Department { Id = _nextId++, Name = name, Description = $"{name} department" });
    }

    public List<Department> GetAll() => _departments.OrderBy(d => d.Name).ToList();
    public Department? GetById(int id) => _departments.FirstOrDefault(d => d.Id == id);
    public Department? GetByName(string name) => _departments.FirstOrDefault(d => d.Name.Equals(name, StringComparison.OrdinalIgnoreCase));

    public Department Add(Department department)
    {
        department.Id = _nextId++;
        _departments.Add(department);
        return department;
    }

    public Department? Update(int id, Department department)
    {
        var existing = GetById(id);
        if (existing == null) return null;
        existing.Name = department.Name;
        existing.Description = department.Description;
        return existing;
    }

    public bool Delete(int id)
    {
        var d = GetById(id);
        if (d == null) return false;
        _departments.Remove(d);
        return true;
    }
}
