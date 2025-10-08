using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace lapr5_2024_25_g5.Services;

public interface IUserService
{
    Task<UserDTO> RegisterBackOfficeUser(CreateUserDTO dto);

    Task<UserDTO> RegisterPatientUser(CreatePatientUserDto dto);

    Task<bool> DeleteUserByEmailAsync(string email);
    
    Task<bool> UserExistsByEmailAsync(string email);
    
}