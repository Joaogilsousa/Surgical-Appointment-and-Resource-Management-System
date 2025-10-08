using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient;

public class LastName : IValueObject
{

    
    public String lastName { get; private set; }
    
    public LastName(String lastName)
    {
        this.lastName = lastName;
    }
    
    public void changeLastName(String lastName)
    {
        this.lastName = lastName;
    }
    
}
