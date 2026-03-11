using EmployeeApi.Models;
using EmployeeApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly IEmployeeRepository _empRepo;
    private readonly IDepartmentRepository _deptRepo;

    public DashboardController(IEmployeeRepository empRepo, IDepartmentRepository deptRepo)
    {
        _empRepo = empRepo;
        _deptRepo = deptRepo;
    }

    [HttpGet("stats")]
    public ActionResult<DashboardStats> GetStats()
    {
        var stats = _empRepo.GetDashboardStats();
        stats.TotalDepartments = _deptRepo.GetAll().Count;
        return Ok(stats);
    }
}
