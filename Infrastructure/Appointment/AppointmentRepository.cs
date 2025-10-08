using DDDSample1.Infrastructure.Shared;
using lapr5_2024_25_g5.Domain.Appointment;
using Microsoft.EntityFrameworkCore;

namespace lapr5_2024_25_g5.Infrastructure.Appointment;

public class AppointmentRepository : BaseRepository<Domain.Appointment.Appointment, AppointmentID>, IAppointmentRepository
{
    
    private readonly DbSet<Domain.Appointment.Appointment> _dbSet;

    public AppointmentRepository(HospitalContext context) : base(context.Appointments)
    {
        _dbSet = context.Set<Domain.Appointment.Appointment>();
    }

    public IQueryable<Domain.Appointment.Appointment> GetAll()
    {
        throw new NotImplementedException();
    }
}