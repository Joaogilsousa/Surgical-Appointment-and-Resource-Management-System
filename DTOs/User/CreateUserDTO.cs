using lapr5_2024_25_g5.Domain;
using Newtonsoft.Json;

namespace lapr5_2024_25_g5.DTOs;

public class CreateUserDTO
{
    public string Name { get; set; }
    public string Email { get; set; }
    public string Role { get; set; } // e.g., Doctor, Nurse, Technician
}