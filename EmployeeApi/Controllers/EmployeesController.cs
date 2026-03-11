using EmployeeApi.Models;
using EmployeeApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class EmployeesController : ControllerBase
{
    private readonly IEmployeeRepository _repo;

    public EmployeesController(IEmployeeRepository repo) => _repo = repo;

    [HttpGet]
    public ActionResult<PagedResult<Employee>> GetPaged(
        [FromQuery] string? search,
        [FromQuery] string? department,
        [FromQuery] string? position,
        [FromQuery] string? status,
        [FromQuery] DateTime? joinDateFrom,
        [FromQuery] DateTime? joinDateTo,
        [FromQuery] string? sortBy,
        [FromQuery] string? sortOrder,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10)
    {
        if (pageSize < 1) pageSize = 10;
        if (pageSize > 100) pageSize = 100;
        if (page < 1) page = 1;
        return Ok(_repo.GetPaged(search, department, position, status, joinDateFrom, joinDateTo, sortBy, sortOrder, page, pageSize));
    }

    [HttpGet("departments")]
    public ActionResult<List<string>> GetDepartmentNames() => Ok(_repo.GetDepartmentNames());

    [HttpGet("positions")]
    public ActionResult<List<string>> GetPositionNames() => Ok(_repo.GetPositionNames());

    [HttpGet("{id:int}")]
    public ActionResult<Employee> GetById(int id)
    {
        var emp = _repo.GetById(id);
        if (emp == null) return NotFound();
        return Ok(emp);
    }

    [HttpPost]
    public ActionResult<Employee> Create([FromBody] Employee employee)
    {
        var created = _repo.Add(employee);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public ActionResult<Employee> Update(int id, [FromBody] Employee employee)
    {
        var updated = _repo.Update(id, employee);
        if (updated == null) return NotFound();
        return Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        if (!_repo.Delete(id)) return NotFound();
        return NoContent();
    }
}
