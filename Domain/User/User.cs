using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Patient;
using Password = lapr5_2024_25_g5.Domain.Shared.Password;

namespace lapr5_2024_25_g5.Domain;

public class User : Entity<UserID>, IAggregateRoot
{
    
    
    public string? Name { get; set; }
    public RoleType? Role { get; set; }
    public UserEmail? Email { get; set; }


    public User()
    {
        
    }
    public User(string name, string role, UserEmail email)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new ArgumentException("Name cannot be null or empty.", nameof(name));
        }


        Name = name;
        if (Enum.TryParse<RoleType>(role.ToUpper(), out var parsedRole))
        {
            Role = parsedRole;
        }
        else
        {
            throw new ArgumentException("Invalid role type.", nameof(role));
        }
        {
            
        }
        Email = email;
        Id=new UserID(Guid.NewGuid());
    }

    public void ClearSensitiveInformation()
    {
        this.Name = "Anonymous";
        this.Email = new UserEmail(Guid.NewGuid().ToString()); // Unique anonymous email
    }
    
    
}