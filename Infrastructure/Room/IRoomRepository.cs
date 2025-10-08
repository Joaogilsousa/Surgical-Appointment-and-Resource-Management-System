using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Room;
using lapr5_2024_25_g5.Infrastructure.Room;
namespace lapr5_2024_25_g5.Infrastructure.Room;
public interface IRoomRepository : IRepository<Domain.Room.Room, RoomID>
{
    public IQueryable<Domain.Room.Room> GetAll();
    
    public Task<Domain.Room.Room> getByIdAsync(RoomID id);
    
    public void Attach(Domain.Room.Room room);
    
    public void Update(Domain.Room.Room room);
    
    

}