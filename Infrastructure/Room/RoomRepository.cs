using DDDSample1.Domain.Shared;
using DDDSample1.Infrastructure.Shared;
using lapr5_2024_25_g5.Domain.Room;
using Microsoft.EntityFrameworkCore;

namespace lapr5_2024_25_g5.Infrastructure.Room;

public class RoomRepository : BaseRepository<Domain.Room.Room, RoomID>, IRoomRepository
{
    private DbSet<Domain.Room.Room> _dbSet;
    
    public RoomRepository(HospitalContext context) : base(context.Rooms)
    {
        _dbSet = context.Set<Domain.Room.Room>();
    }

    public IQueryable<Domain.Room.Room> GetAll()
    {
        return _dbSet.AsQueryable();
    }
    
    
    public async Task<Domain.Room.Room> getByIdAsync(RoomID id)
    {
        return await _dbSet.FirstOrDefaultAsync(o => o.Id.Equals(id));
    }
    
    public void Attach(Domain.Room.Room room)
    {
        _dbSet.Attach(room);
    }
    
    public void Update(Domain.Room.Room room)
    {
        _dbSet.Update(room);
    }
}