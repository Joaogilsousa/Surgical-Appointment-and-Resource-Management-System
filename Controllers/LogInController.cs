using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.Google;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using lapr5_2024_25_g5.Services;

namespace lapr5_2024_25_g5.Controllers
{
    [Route("[controller]")]
    public class LoginController : ControllerBase
    {
        private readonly IUserService _userService;
        
        public LoginController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet("login")]
        public IActionResult Login()
        {
            Console.WriteLine("Login");
            var redirectUrl = Url.Action("LoginResponse", "Login");
            var properties = new AuthenticationProperties { RedirectUri = redirectUrl };
            return Challenge(properties, GoogleDefaults.AuthenticationScheme);
        }

        [Authorize (Roles = "ADMIN, DOCTOR, PATIENT")]
        [HttpGet("login-response")]
        public async Task<IActionResult> LoginResponse()
        {
            var result = await HttpContext.AuthenticateAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            if (!result.Succeeded || result.Principal == null)
            {
                return Unauthorized();
            }

            var email = result.Principal.FindFirstValue(ClaimTypes.Email);
            var name = result.Principal.Identity.Name;
            var userId = result.Principal.FindFirstValue(ClaimTypes.NameIdentifier);
            var role = result.Principal.FindFirstValue(ClaimTypes.Role);

            var claims = new[]
            {
                new Claim(ClaimTypes.Name, name),
                new Claim(ClaimTypes.Email, email),
                new Claim(ClaimTypes.NameIdentifier, userId),
                new Claim(ClaimTypes.Role, role)
            };

            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
            var principal = new ClaimsPrincipal(identity);

            // Realizar o login e adicionar as claims
            await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, principal);

            if (role == "ADMIN")
            {
                return Redirect("http://localhost:4200/admin");
            }

            if (role == "DOCTOR")
            {
                return Redirect("http://localhost:4200/doctor");
            }
            else
            {
                bool isPatient = true;
                try
                {
                    isPatient = await _userService.UserExistsByEmailAsync(email);
                }
                catch (Exception ex)
                {
                    isPatient = false;
                }
                
                if (isPatient)
                {
                    return Redirect("http://localhost:4200/patient");
                }
                return Redirect("http://localhost:4200/unregisteredpatient");
            }

            // Retornar os dados do user para testar
            // return Ok(new { name, email, role });
        }

        [HttpGet("logout")]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return Redirect("/Login/login");
        }
    }
}