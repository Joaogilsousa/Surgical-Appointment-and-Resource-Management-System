using lapr5_2024_25_g5.Domain.Room;
using lapr5_2024_25_g5.DTOs.Room;

namespace lapr5_2024_25_g5.Services;

public interface IRoomService
{
    
    public void addRooms();
    public Task<IEnumerable<RoomDTO>> getAllRooms();
    public Task<RoomDTO> getRoomById(int id);

}