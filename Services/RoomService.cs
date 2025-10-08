using DDDSample1.Domain.Shared;
using Domain.Shared;
using lapr5_2024_25_g5.Domain.Room;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs.Room;
using lapr5_2024_25_g5.Infrastructure.Room;
using lapr5_2024_25_g5.Mappers.Room;

namespace lapr5_2024_25_g5.Services;

public class RoomService : IRoomService
{
    private readonly IRoomRepository _roomRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ILogger<IRoomService> _logger;
    private readonly IConfiguration _config;

    public RoomService(IRoomRepository roomRepository, IUnitOfWork unitOfWork)
    {
        _roomRepository = roomRepository;
        _unitOfWork = unitOfWork;
    }

    
    public async Task SetRoomOccupied(int roomId)
    {
        var room = await _roomRepository.GetByIdAsync(new RoomID(roomId));
        if (room == null)
        {
            _logger.LogError("Room not found: {RoomId}", roomId);
            return;
        }

        room.OccupyRoom();
        _roomRepository.Update(room);
        await _unitOfWork.CommitAsync();
        _logger.LogInformation("Room {RoomId} set to occupied", roomId);
    }

    public async Task SetRoomAvailable(int roomId)
    {
        var room = await _roomRepository.GetByIdAsync(new RoomID(roomId));
        if (room == null)
        {
            _logger.LogError("Room not found: {RoomId}", roomId);
            return;
        }

        room.VacateRoom();
        _roomRepository.Update(room);
        await _unitOfWork.CommitAsync();
        _logger.LogInformation("Room {RoomId} set to available", roomId);
    }

   public void addRooms()
    {
        
            var equipment = new AssignedEquipment(new List<string> { "ECG Machine", "Oxygen Tank" });
        var maintenanceSlots = new AvailabilitySlots();
        maintenanceSlots.AddSlot(new Slot(DateTime.Now.AddHours(2), DateTime.Now.AddHours(4)));

        var room1= new Room(
            "ICU Room",
            2,
            equipment,
            maintenanceSlots
        );
         
        try
        {
          //  _roomRepository.AddAsync(room1);
             _unitOfWork.CommitAsync();
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
            Console.WriteLine(ex.InnerException?.Message);
        }

         
        
    }
   
    public async Task<RoomDTO> getRoomById(int id)
    {
        try
        {
            var room = await _roomRepository.getByIdAsync(new RoomID(id));
            return new RoomMapper().ToDto(room);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "An error occurred while retrieving a room by id.");
            throw;
        }
    }
    public async Task<IEnumerable<RoomDTO>> getAllRooms()
    {
        try
        {
            var rooms = await _roomRepository.GetAllAsync();
            return rooms.Select(room => new RoomMapper().ToDto(room));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "An error occurred while retrieving all rooms.");
            throw;
        }
    }
}

