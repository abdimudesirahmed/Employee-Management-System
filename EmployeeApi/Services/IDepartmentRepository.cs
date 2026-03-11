using EmployeeApi.Models;

namespace EmployeeApi.Services;

public interface IDepartmentRepository
{
    List<Department> GetAll();
    Department? GetById(int id);
    Department? GetByName(string name);
    Department Add(Department department);
    Department? Update(int id, Department department);
    bool Delete(int id);
}
