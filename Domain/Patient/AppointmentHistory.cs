using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient;

public class AppointmentHistory(List<String> appointments) : IValueObject
{
    public List<String> appointments { get; private set; } = appointments;

    public void AddAppointment(String appointment)
    {
        this.appointments.Add(appointment);
    }
}