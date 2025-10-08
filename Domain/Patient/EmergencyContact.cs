using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient;

public class EmergencyContact : IValueObject
{
    public String emergencyContact { get; private set; }
    
    public EmergencyContact(String emergencyContact)
    {
        this.emergencyContact = emergencyContact;
    }
    
    public void ChangeEmergyContact(String emergyContact)
    {
        this.emergencyContact = emergyContact;
    }
}