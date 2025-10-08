using DDDSample1.Infrastructure.Shared;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.Domain.Shared;
using Microsoft.EntityFrameworkCore;

namespace lapr5_2024_25_g5.Infrastructure.Staff
{
    public class StaffRepository : BaseRepository<Domain.Staff.Staff, LicenseNumber>, IStaffRepository
    {
        private readonly HospitalContext _context; // Store the context

        public StaffRepository(HospitalContext dbContext) : base(dbContext.Staffs) // Pass DbSet<Staff>
        {
            _context = dbContext; // Assign the context to the field
        }


        public Task<Domain.Staff.Staff> GetByLicenseNumberAsync(LicenseNumber licenseNumber)
        {
            throw new NotImplementedException();
        }

        public async Task<List<Domain.Staff.Staff>> SearchByNameAsync(string name)
        {
            return await _context.Staffs
                .Where(s => s.FullName.fullName.Contains(name))
                .ToListAsync();
        }

        // Search by email
        public async Task<Domain.Staff.Staff?> SearchByEmailAsync(string email)
        {
            return await _objs.FirstOrDefaultAsync(u => u.Email.Equals(new UserEmail(email)));

        }

        // Search by specialization
        public async Task<List<Domain.Staff.Staff>> SearchBySpecializationAsync(string specialization)
        {
            return await _context.Staffs
                .Where(s => s.Specialization.Area.Contains(specialization))
                .ToListAsync();
        }
    }
}