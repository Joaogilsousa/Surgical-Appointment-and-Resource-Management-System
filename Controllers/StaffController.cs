using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace lapr5_2024_25_g5.Controllers
{
    [Route("api/staff")]
    [ApiController]
    public class StaffController : ControllerBase
    {
        private readonly IStaffService _staffService; // Inject the staff service

        public StaffController(IStaffService staffService)
        {
            _staffService = staffService;
        }

        //[Authorize(Roles = "ADMIN")]
        [HttpPost("create")]
        public async Task<IActionResult> RegisterStaff([FromBody] CreateStaffDTO dto)
        {
            try
            {
                var staff = await _staffService.RegisterStaff(dto); // Call to register staff
                return Ok(staff);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

        //[Authorize(Roles = "ADMIN")]
        [HttpGet]
        public async Task<IActionResult> GetStaff()
        {
            try
            {
                var staffMembers = await _staffService.GetAllStaff(); // Call to get all staff
                return Ok(staffMembers);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

       // [Authorize(Roles = "ADMIN")]
        [HttpPut("update/{id}")]
        public async Task<IActionResult> UpdateStaff(Guid id, [FromBody] UpdateStaffDTO dto)
        {
            try
            {
                var updatedStaffDto = await _staffService.UpdateStaffAsync(id, dto);
                return Ok(updatedStaffDto);
            } 
            catch (InexistentObjectException e) 
            {
                             return NotFound(e.Message + e.StackTrace);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
           
           

        }

        // Search by name
     //   [Authorize(Roles = "ADMIN")]
        [HttpGet("search/name")]
        public async Task<ActionResult<List<StaffDTO>>> SearchByName([FromQuery] string name)
        {
            try
            {
                var staff = await _staffService.SearchByNameAsync(name);
                return Ok(staff);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

        // Search by email
        //[Authorize(Roles = "ADMIN")]
        [HttpGet("search/email")]
        public async Task<ActionResult<List<StaffDTO>>> SearchByEmail([FromQuery] string email)
        {
            try
            {
                var staff = await _staffService.SearchByEmailAsync(email);
                return Ok(staff);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

        // Search by specialization
     //   [Authorize(Roles = "ADMIN")]
        [HttpGet("search/specialization")]
        public async Task<ActionResult<List<object>>> SearchBySpecialization([FromQuery] string specialization)
        {
            try
            {
                var staffList = await _staffService.SearchBySpecializationAsync(specialization);

                // Transform the list to include delete links
                var result = staffList.Select(s => new
                {
                    FullName = s.fullName,
                    Specialization = s.specialization,
                    LicenseNumber = s.licenseNumber,
                    Email = s.email,
                    Phone = s.phone,
                    AvailabilitySlots = s.availabilitySlots,
                    DeleteLink = Url.Action("DeleteStaff", "NomeDoSeuController",
                        new { LicenseNumber = s.licenseNumber }, Request.Scheme)
                }).ToList();

                return Ok(result);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

     //   [Authorize(Roles = "ADMIN")]
        [HttpDelete("{id:guid}")]
        public async Task<ActionResult> DeleteStaff(Guid id)
        {
            try
            {
                await _staffService.DeleteStaffAsync(id);
                return NoContent(); // 204 No Content quando a operação é bem-sucedida
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace); // Retorna uma mensagem de erro apropriada
            }
        }
        
    }
}