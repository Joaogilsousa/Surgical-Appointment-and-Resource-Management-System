using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient;

public class FullName : IValueObject
{
    public String fullName { get; private set; }
    
    public FullName(String fullName)
    {
        this.fullName = fullName;
    }
    
    public void ChangeFullName(String fullName)
    {
        this.fullName = fullName;
    }
}