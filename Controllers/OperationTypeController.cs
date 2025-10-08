using Microsoft.AspNetCore.Mvc;
using lapr5_2024_25_g5.DTOs.OperationType;
using lapr5_2024_25_g5.Services.OperationType;
using Microsoft.AspNetCore.Authorization;

namespace lapr5_2024_25_g5.Controllers;

[Route("api/OperationType")]
[ApiController]
public class OperationTypeController : ControllerBase
{
    private readonly IOperationTypeService _operationTypeService;

    public OperationTypeController(IOperationTypeService operationTypeService)
    {
        _operationTypeService = operationTypeService;
    }
    //[Authorize (Roles = "ADMIN, DOCTOR")]
    [HttpPost]
    public async Task<IActionResult> CreateOperationType([FromBody] CreateOperationTypeDTO createOperationTypeDto)
    {
        if (createOperationTypeDto == null)
        {
            return BadRequest("Invalid data.");
        }

        try
        {
            OperationTypeDTO result = await _operationTypeService.CreateOperationType(createOperationTypeDto);
            return CreatedAtAction(nameof(CreateOperationType), new { id = result.OperationTypeId }, result);
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
    // [Authorize (Roles = "ADMIN, DOCTOR")]
    [HttpGet]
    public async Task<IActionResult> GetOperationTypes()
    {
        try
        {
            List<OperationTypeDTO> operationTypes = await _operationTypeService.GetOperationTypes();
            return Ok(operationTypes);
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
   // [Authorize (Roles = "ADMIN, DOCTOR")]
    [HttpPut("{id}/deactivate")]
    public async Task<IActionResult> DeactivateOperationType(string id)
    {
        try
        {
            bool result = await _operationTypeService.MarkOperationTypeAsInactive(id);
            if (!result)
            {
                return NotFound("Operation type not found.");
            }

            return Ok("Operation type marked as inactive.");
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
    
    //[Authorize (Roles = "ADMIN, DOCTOR")]
    [HttpPut("update/{id}")]
    public async Task<IActionResult> UpdateOperationType(String id,[FromBody] UpdateOperationTypeDTO updateOperationTypeDto)
    {
        if (updateOperationTypeDto == null)
        {
            return BadRequest("Invalid data.");
        }

        try
        {
            OperationTypeDTO result = await _operationTypeService.UpdateOperationType(updateOperationTypeDto, id);
            return Ok(result);
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
    
    
    
    [HttpGet("{id}")]
    public async Task<IActionResult> GetOperationTypeById(string id)
    {
        try
        {
            OperationTypeDTO operationType = await _operationTypeService.GetOperationTypeById(id);
            if (operationType == null)
            {
                return NotFound("Operation type not found.");
            }

            return Ok(operationType);
        }
        catch (Exception ex)
        {
            // Log the exception (optional)
            return StatusCode(500, "Internal server error: " + ex.Message);
        }
    }
}