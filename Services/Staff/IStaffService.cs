using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs;

namespace lapr5_2024_25_g5.Services
{
    public interface IStaffService
    {
        Task<StaffDTO> RegisterStaff(CreateStaffDTO dto);
        Task<List<StaffDTO>> GetAllStaff();
        
        Task<StaffDTO> UpdateStaffAsync(Guid id, UpdateStaffDTO dto);
        
        Task<List<StaffDTO>> SearchByNameAsync(string name);
        Task<StaffDTO> SearchByEmailAsync(string email);
        Task<List<StaffDTO>> SearchBySpecializationAsync(string specialization);
        Task DeleteStaffAsync(Guid id);

        
        
    }
}