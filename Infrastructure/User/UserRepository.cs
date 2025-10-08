using DDDSample1.Infrastructure.Shared;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Infrastructure;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

public class UserRepository : BaseRepository<User, UserID>, IUserRepository
{
    private readonly HospitalContext _dbContext;

    public UserRepository(HospitalContext dbContext) : base(dbContext.Users)
    {
        _dbContext = dbContext;
    }

    public async Task<IEnumerable<User>> GetAllUsersAsync()
    {
        return await _dbContext.Users.ToListAsync();
    }

    public async Task<User> GetByEmailAsync(string email)
    {
        return await _dbContext.Users.FirstOrDefaultAsync(u => u.Email.Equals(new UserEmail(email)));
    }

    public async Task<IEnumerable<User>> GetUsersByRoleAsync(string role)
    {
        return await _dbContext.Users
            .Where(u => u.Role.ToString().ToLower() == role.ToLower())
            .ToListAsync();
    }
    public void Remove(User user)
    {
        _objs.Remove(user);
    }
}