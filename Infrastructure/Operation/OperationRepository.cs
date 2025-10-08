using DDDSample1.Infrastructure.Shared;
using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.Operation;
using Microsoft.EntityFrameworkCore;

public class OperationRepository : BaseRepository<Operation, OperationID>, IOperationRepository
{
    private readonly DbSet<Operation> _dbSet;

    public OperationRepository(HospitalContext context) : base(context.Operations)
    {
        _dbSet = context.Set<Operation>();
    }

    public IQueryable<Operation> GetAll()
    {
        return _dbSet.AsQueryable();
    }

    public IQueryable<Operation> FilterByPatientName(string patientName)
    {
        return _dbSet.Where(o => o.PatientID.ToString().Contains(patientName));
    }

    public IQueryable<Operation> FilterByOperationType(string operationType)
    {
        return _dbSet.Where(o => o.OperationTypeID.ToString().Contains(operationType));
    }

    public IQueryable<Operation> FilterByPriority(Priority priority)
    {
        return _dbSet.Where(o => o.Priority == priority);
    }
    
    public async Task<Operation> GetOperationById(OperationID id)
    {
        return await _dbSet.FirstOrDefaultAsync(o => o.Id.Equals(id));
    }

   
}