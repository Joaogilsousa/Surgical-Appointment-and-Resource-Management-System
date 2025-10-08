using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Infrastructure.Staff
{
    public interface IStaffRepository : IRepository<Domain.Staff.Staff, LicenseNumber>
    {
        // You can add specific methods for Staff if needed, such as:
        Task<Domain.Staff.Staff> GetByLicenseNumberAsync(LicenseNumber licenseNumber);
        Task<List<Domain.Staff.Staff>> SearchByNameAsync(string name);
        Task<Domain.Staff.Staff?> SearchByEmailAsync(string email);
        Task<List<Domain.Staff.Staff>> SearchBySpecializationAsync(string specialization);
    }
    }
