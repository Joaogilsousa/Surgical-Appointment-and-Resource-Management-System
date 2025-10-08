using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Operation;

namespace lapr5_2024_25_g5.Infrastructure.Operation;

public interface IOperationRepository : IRepository<Domain.Operation.Operation, OperationID>
    
{
    public IQueryable<Domain.Operation.Operation> GetAll();
    public IQueryable<Domain.Operation.Operation> FilterByPatientName(string patientName);
    public IQueryable<Domain.Operation.Operation> FilterByOperationType(string operationType);
    public IQueryable<Domain.Operation.Operation> FilterByPriority(Priority priority);
    public Task<Domain.Operation.Operation> GetOperationById(OperationID id);
}