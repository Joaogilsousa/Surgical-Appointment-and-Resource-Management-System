using lapr5_2024_25_g5.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Appointment;

public class AppointmentID : UniqueID
{
    public AppointmentID(string value) : base(value)
    {
    }

    public AppointmentID(Guid value) : base(value)
    {
    }
    
}