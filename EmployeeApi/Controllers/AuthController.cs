using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using EmployeeApi.Models;

namespace EmployeeApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IConfiguration _config;

    public AuthController(IConfiguration config)
    {
        _config = config;
    }

    [HttpPost("login")]
    [AllowAnonymous]
    public ActionResult<LoginResponse> Login([FromBody] LoginRequest request)
    {
        var username = _config["Admin:Username"] ?? "admin";
        var password = _config["Admin:Password"] ?? "Admin@123";

        if (string.IsNullOrWhiteSpace(request.Username) || request.Username != username || request.Password != password)
            return Unauthorized(new { message = "Invalid username or password." });

        var token = GenerateJwt(request.Username);
        var durationMinutes = int.TryParse(_config["Jwt:DurationInMinutes"], out var m) ? m : 60;

        return Ok(new LoginResponse
        {
            Token = token,
            Username = request.Username,
            ExpiresAt = DateTime.UtcNow.AddMinutes(durationMinutes)
        });
    }

    [HttpGet("me")]
    [Authorize]
    public IActionResult Me()
    {
        var name = User.FindFirst(ClaimTypes.Name)?.Value ?? User.FindFirst("sub")?.Value;
        return Ok(new { username = name });
    }

    private string GenerateJwt(string username)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"] ?? "fallback-key-min-32-characters!!"));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var issuer = _config["Jwt:Issuer"] ?? "EmployeeApi";
        var audience = _config["Jwt:Audience"] ?? "EmployeeApp";
        var durationMinutes = int.TryParse(_config["Jwt:DurationInMinutes"], out var m) ? m : 60;

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, username),
            new Claim(JwtRegisteredClaimNames.Sub, username),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            issuer,
            audience,
            claims,
            expires: DateTime.UtcNow.AddMinutes(durationMinutes),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
