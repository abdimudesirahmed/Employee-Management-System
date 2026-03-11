using EmployeeApi.Models;
using EmployeeApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DepartmentsController : ControllerBase
{
    private readonly IDepartmentRepository _repo;

    public DepartmentsController(IDepartmentRepository repo) => _repo = repo;

    [HttpGet]
    public ActionResult<List<Department>> GetAll() => Ok(_repo.GetAll());

    [HttpGet("{id:int}")]
    public ActionResult<Department> GetById(int id)
    {
        var d = _repo.GetById(id);
        if (d == null) return NotFound();
        return Ok(d);
    }

    [HttpPost]
    public ActionResult<Department> Create([FromBody] Department department)
    {
        var created = _repo.Add(department);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public ActionResult<Department> Update(int id, [FromBody] Department department)
    {
        var updated = _repo.Update(id, department);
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
