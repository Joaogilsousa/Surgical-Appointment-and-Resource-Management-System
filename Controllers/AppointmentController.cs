using lapr5_2024_25_g5.Domain.Appointment;
using lapr5_2024_25_g5.DTOs.Appointment;
using lapr5_2024_25_g5.Services.Appointment;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace lapr5_2024_25_g5.Controllers;

    [Route("api/appointments")]
    [ApiController]
public class AppointmentController : ControllerBase
{
    
    
    private readonly IAppointmentService _appointmentService;

    public AppointmentController(IAppointmentService appointmentService)
    {
        _appointmentService = appointmentService;
    }


    [Authorize(Roles = "DOCTOR")]

    [HttpPost("create")]
    public async Task<IActionResult> CreateAppointment ([FromBody] CreateAppointmentDTO createAppointmentDTO)
    {
        if (createAppointmentDTO == null)
        {
            return BadRequest("Invalid data.");
        }

        try
        {
            AppointmentDTO result = await _appointmentService.CreateAppointment(createAppointmentDTO);
            return CreatedAtAction(nameof(CreateAppointment), new { id = result.AppointmentID }, result);
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
    
    [Authorize(Roles = "DOCTOR")]
    [HttpGet("staff-for-operation/{operationId}")]
    public async Task<IActionResult> GetStaffForOperation(string operationId)
    {
        try
        {
            var staff = await _appointmentService.GetStaffForOperation(operationId);
            return Ok(staff);
        }
        catch (Exception ex)
        {
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
    
    

  
}