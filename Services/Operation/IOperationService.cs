using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.DTOs.Operation;

namespace lapr5_2024_25_g5.Services.Operation;

public interface IOperationService
{
    Task<OperationDTO> RegisterOperation(CreateOperationDTO dto, string email);
    
    Task<List<OperationByNamesDto>> GetOperations();

    public Task<OperationDTO> getOperationById(Guid id);
    // Task<OperationDTO> UpdateOperationAsync(Guid id, UpdateOperationDTO dto);
    
    Task DeleteOperation(Guid operationId);
    Task<List<OperationByNamesDto>> SearchOperations(string patientName, string operationType, Priority? priority, bool? isActive);
    Task<OperationDTO> UpdateOperation(Guid id, UpdateOperationDTO dto);
}