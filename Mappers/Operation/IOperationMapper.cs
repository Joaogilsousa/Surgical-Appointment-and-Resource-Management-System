using lapr5_2024_25_g5.DTOs.Operation;

namespace lapr5_2024_25_g5.Mappers.Operation;

public interface IOperationMapper : IMapper<Domain.Operation.Operation,OperationDTO,CreateOperationDTO>
{
    Domain.Operation.Operation toEntity(CreateOperationDTO createDto, string doctorId);
}