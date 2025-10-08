using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Appointment;

namespace lapr5_2024_25_g5.Infrastructure.Appointment;

public interface IAppointmentRepository :IRepository<Domain.Appointment.Appointment, AppointmentID>
{
    public IQueryable<Domain.Appointment.Appointment> GetAll();
}