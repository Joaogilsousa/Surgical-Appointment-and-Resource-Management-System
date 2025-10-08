using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Specialization;

namespace lapr5_2024_25_g5.Infrastructure.Specialization;

public interface ISpecializationRepository : IRepository<Domain.Specialization.Specialization, SpecializationID>
{
    void Attach(Domain.Specialization.Specialization specialization);
    
    void Update(Domain.Specialization.Specialization specialization);
    
    Task<Domain.Specialization.Specialization?> GetByNameAsync(string name);
}