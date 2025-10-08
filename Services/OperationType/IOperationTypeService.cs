using lapr5_2024_25_g5.DTOs.OperationType;

namespace lapr5_2024_25_g5.Services.OperationType;

public interface IOperationTypeService
{
    Task<List<OperationTypeDTO>> GetOperationTypes();
    Task<OperationTypeDTO> CreateOperationType(CreateOperationTypeDTO operationTypeDto);
    Task<OperationTypeDTO> UpdateOperationType(UpdateOperationTypeDTO updateOperationTypeDto, string id);
    Task<bool> MarkOperationTypeAsInactive(string id);

    public Task<OperationTypeDTO> GetOperationTypeById(string id);

}