using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain;

namespace lapr5_2024_25_g5.Infrastructure;

public interface IUserRepository : IRepository<Domain.User, UserID>
{
    Task<IEnumerable<User>> GetAllUsersAsync();
    
    Task<User> GetByEmailAsync(string email);
    
    void Remove(User user);
    
    Task<IEnumerable<User>> GetUsersByRoleAsync(string role); // Novo método
}