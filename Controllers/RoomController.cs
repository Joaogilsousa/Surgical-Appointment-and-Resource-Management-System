using lapr5_2024_25_g5.Services;
using Microsoft.AspNetCore.Mvc;

namespace lapr5_2024_25_g5.Controllers;
[Route("api/rooms")]
[ApiController]
public class RoomController : ControllerBase
{
    
    private readonly IRoomService _roomService;
    
    public RoomController(IRoomService roomService)
    {
        _roomService = roomService;
    }
    
  
    [HttpGet]
    public async Task<IActionResult> GetRooms()
    {
        try
        {
            var rooms = await _roomService.getAllRooms();
            return Ok(rooms);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + e.StackTrace);
        }
    }
    
    
    [HttpGet("{id}")]
    public async Task<IActionResult> GetRoom(int id)
    {
        try
        {
            var room = await _roomService.getRoomById(id);
            return Ok(room);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message + e.StackTrace);
        }
    }
}