namespace lapr5_2024_25_g5.Domain.Staff;

using DDDSample1.Domain.Shared;

public class FirstName : IValueObject 
{
    
    public String firstName { get; private set; }
    
    public FirstName(String firstName)
    {
        this.firstName = firstName;
    }
    
    public void ChangeFirstName(String firstName)
    {
        this.firstName = firstName;
    }
    
}