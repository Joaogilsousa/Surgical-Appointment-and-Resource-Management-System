using System.Security.Claims;
using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.DTOs.Operation;
using lapr5_2024_25_g5.Services.Operation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace lapr5_2024_25_g5.Controllers;

[Route("api/operations")]
[ApiController]
public class OperationController : ControllerBase
{
    private readonly IOperationService _operationService;
    
    public OperationController(IOperationService operationService)
    {
        _operationService = operationService;
    }
    
    
    
    
    [Authorize(Roles = "DOCTOR")]
    [HttpGet("{id}")]
    public async Task<IActionResult> GetOperation(Guid id)
    {
        try
        {
            var operation = await _operationService.getOperationById(id);
            return Ok(operation);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + e.StackTrace);
        }
    }
    
    [Authorize(Roles = "DOCTOR")]
    [HttpPost("create")]
    public async Task<IActionResult> CreateOperation([FromBody] CreateOperationDTO dto)
    {
        try
        {
             var email = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.Email)?.Value;
            //var email = "pmanuelambrosio@gmail.com";
            
            var operation = await _operationService.RegisterOperation(dto, email);
            return Ok(operation);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + e.StackTrace);
        }
    }
    
    [Authorize(Roles = "DOCTOR")]
    [HttpPut("update/{id}")]
    public async Task<IActionResult> UpdateOperation(Guid id, [FromBody] UpdateOperationDTO dto)
    {
        try
        {
            var updatedOperation = await _operationService.UpdateOperation(id, dto);
            return Ok(updatedOperation);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + e.StackTrace);
        }
      
    }
    
    // [Authorize(Roles = "DOCTOR")]
    [HttpDelete]
    public async Task<IActionResult> DeleteOperation([FromQuery] Guid operationId)
    {
        try
        {
            await _operationService.DeleteOperation(operationId);
            return Ok();
        } 
        catch (Exception e)
        {
            return BadRequest(e.Message + e.StackTrace);
        }
    }
    
    [Authorize(Roles = "DOCTOR")]
    [HttpGet]
    public async Task<IActionResult> GetOperations()
    {
        try
        {
            var operation = await _operationService.GetOperations();
            return Ok(operation);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + e.StackTrace);
        }
    }
    [Authorize(Roles = "DOCTOR")]
    [HttpGet("search")]
    public async Task<IActionResult> SearchOperations([FromQuery] string? patientName, [FromQuery] string? operationType, [FromQuery] string? priority, [FromQuery] bool? isActive)
    {
        try
        {
           Priority? parsedPriority = null;
                    if (!string.IsNullOrEmpty(priority))
                    {
                        parsedPriority = Enum.TryParse<Priority>(priority, true, out var result) ? result : (Priority?)null;
                    }
            var operations = await _operationService.SearchOperations(patientName, operationType, parsedPriority, isActive);
            return Ok(operations);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + e.StackTrace);
        }
    }
}