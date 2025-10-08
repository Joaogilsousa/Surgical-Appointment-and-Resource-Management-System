using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.OperationType;

namespace lapr5_2024_25_g5.Infrastructure.OperationType;

public interface IOperationTypeRepository : IRepository<Domain.OperationType.OperationType, OperationTypeID>
{
    void Attach(Domain.OperationType.OperationType operationType);
    
    void Update(Domain.OperationType.OperationType operationType);
    
    Task<Domain.OperationType.OperationType?> GetByNameAsync(string name);

    public Task<Domain.OperationType.OperationType?> GetByIdAsync(Domain.OperationType.OperationTypeID id);

}