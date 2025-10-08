using System.Text.RegularExpressions;
using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain;

public class UserEmail 
{
    private static readonly Regex emailRegex = new(@"^([\w\.\-]+)@([\w\-]+)((\.(\w){2,3})+)$");
    public string Value { get; private set; }

    // Default constructor for EF Core
    private UserEmail() { }

    public UserEmail(string email)
    {
        if (string.IsNullOrEmpty(email))
        {
            throw new ArgumentNullException(nameof(email), "Email cannot be null or empty");
        }

        if (!Guid.TryParse(email, out _) && !emailRegex.IsMatch(email))
        {
            throw new ArgumentException("Email format is invalid or not a GUID", nameof(email));
        }

        Value = email;
    }

    
    public UserEmail(Guid guid)
    {
        this.Value = $"anonymous-{guid.ToString()}@example.com";
    }
    
    public bool Equals(object? obj)
    {
        if (obj == null || GetType() != obj.GetType())
        {
            return false;
        }

        UserEmail userEmail = (UserEmail)obj;
        return Value.Equals(userEmail.Value);
    }

    
}