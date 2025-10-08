using Microsoft.AspNetCore.Mvc;
using lapr5_2024_25_g5.DTOs.OperationType;
using lapr5_2024_25_g5.DTOs.Specialization;
using lapr5_2024_25_g5.Services.OperationType;
using lapr5_2024_25_g5.Services.Specialization;
using Microsoft.AspNetCore.Authorization;

namespace lapr5_2024_25_g5.Controllers;

[Route("api/Specialization")]
[ApiController]
public class SpecializationController : ControllerBase
{
    private readonly ISpecializationService _specializationService;

    public SpecializationController(ISpecializationService specializationService)
    {
        _specializationService = specializationService;
    }
    //[Authorize (Roles = "ADMIN")]
    [HttpPost]
    public async Task<IActionResult> CreateSpecialization([FromBody] CreateSpecializationDTO createSpecializationDto)
    {
        if (createSpecializationDto == null)
        {
            return BadRequest("Invalid data.");
        }

        try
        {
            SpecializationDTO result = await _specializationService.CreateSpecializationType(createSpecializationDto);
            return CreatedAtAction(nameof(CreateSpecialization), new { id = result.SpecializationId }, result);
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
    //[Authorize (Roles = "ADMIN")]
    [HttpGet]
    public async Task<IActionResult> GetSpecializations()
    {
        try
        {
            List<SpecializationDTO> specializations = await _specializationService.GetSpecializations();
            return Ok(specializations);
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
    
    //[Authorize (Roles = "ADMIN")]
    [HttpPut("update/{id}")]
    public async Task<IActionResult> UpdateSpecialization(String id,[FromBody] UpdateSpecializationDTO updateSpecializationDto)
    {
        if (updateSpecializationDto == null)
        {
            return BadRequest("Invalid data.");
        }

        try
        {
            SpecializationDTO result = await _specializationService.UpdateOperationType(updateSpecializationDto, id);
            return Ok(result);
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
    
    //[Authorize (Roles = "ADMIN")]
    [HttpDelete("delete/{id}")]
    public async Task<IActionResult> DeleteSpecialization(String id)
    {
        try
        {
            await _specializationService.DeleteSpecialization(id);
            return Ok("Specialization deleted");
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
}