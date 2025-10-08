using System.Runtime.InteropServices.JavaScript;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace lapr5_2024_25_g5.Controllers
{
    [Route("api/users")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IUserRepository _userRepository;

        public UserController(IUserService userService, IUserRepository userRepository)
        {
            _userService = userService;
            this._userRepository = userRepository;
        }
        [Authorize(Roles = "ADMIN")]
        [HttpPost("register")]
        public async Task<IActionResult> RegisterBackOfficeUser([FromBody] CreateUserDTO dto)
        {
            try
            {
                var user = await _userService.RegisterBackOfficeUser(dto);
                return Ok(user);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }
        
        [HttpGet]
        public async Task<IActionResult> GetUsers()
        {
            try
            {
                var users = await _userRepository.GetAllUsersAsync();
                return Ok(users);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }
        
        [HttpPost("register/patient")]
        public async Task<IActionResult> RegisterPatientUser([FromBody] CreatePatientUserDto dto)
        {
            try
            {
                var user = await _userService.RegisterPatientUser(dto);
                return Ok(user);
            }
            catch (InexistentObjectException e)
            {
                return NotFound(e.Message + e.StackTrace);
            }
            catch (UniquArgumentException e)
            {
                return Conflict(e.Message + e.StackTrace);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }
    }
}