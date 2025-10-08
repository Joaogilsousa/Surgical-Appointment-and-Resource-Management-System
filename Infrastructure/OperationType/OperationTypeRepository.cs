using DDDSample1.Infrastructure.Shared;
using Microsoft.EntityFrameworkCore;

namespace lapr5_2024_25_g5.Infrastructure.OperationType;

public class OperationTypeRepository : BaseRepository<Domain.OperationType.OperationType, Domain.OperationType.OperationTypeID>, IOperationTypeRepository
{
    
    private readonly DbSet<Domain.OperationType.OperationType?> _dbSet;

    public OperationTypeRepository(HospitalContext dbContext) : base(dbContext.OperationTypes)
    {
        _dbSet = dbContext.Set<Domain.OperationType.OperationType>();
    }

    public void Attach(Domain.OperationType.OperationType operationType)
    {
        _dbSet.Attach(operationType);
    }
    
    public void Update(Domain.OperationType.OperationType operationType)
    {
        _dbSet.Update(operationType);
    }
    
    
    public async Task<Domain.OperationType.OperationType?> GetByNameAsync(string name)
    {
        return await _dbSet.FirstOrDefaultAsync(o => o.OperationName == name);
    }
}