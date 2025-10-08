using DDDSample1.Infrastructure.Shared;
using Microsoft.EntityFrameworkCore;

namespace lapr5_2024_25_g5.Infrastructure.Specialization;

public class SpecializationRepository : BaseRepository<Domain.Specialization.Specialization, Domain.Specialization.SpecializationID>, ISpecializationRepository
{
    
    private readonly DbSet<Domain.Specialization.Specialization?> _dbSet;

    public SpecializationRepository(HospitalContext dbContext) : base(dbContext.Specializations)
    {
        _dbSet = dbContext.Set<Domain.Specialization.Specialization>();
    }

    public void Attach(Domain.Specialization.Specialization specialization)
    {
        _dbSet.Attach(specialization);
    }
    
    public void Update(Domain.Specialization.Specialization specialization)
    {
        _dbSet.Update(specialization);
    }
    
    
    public async Task<Domain.Specialization.Specialization?> GetByNameAsync(string name)
    {
        return await _dbSet.FirstOrDefaultAsync(o => o.SpecializationName == name);
    }
}