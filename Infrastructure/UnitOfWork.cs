using Domain.Shared;

namespace lapr5_2024_25_g5.Infrastructure;

public class UnitOfWork : IUnitOfWork
{
    private readonly HospitalContext _context;

    public UnitOfWork(HospitalContext context)
    {
        this._context = context;
    }

    public async Task<int> CommitAsync()
    {
        return await this._context.SaveChangesAsync();
    }
}