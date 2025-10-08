using Microsoft.EntityFrameworkCore;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Infrastructure.Appointment;
using lapr5_2024_25_g5.Infrastructure.Operation;
using lapr5_2024_25_g5.Infrastructure.OperationType;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Infrastructure.Room;
using lapr5_2024_25_g5.Infrastructure.Specialization;
using lapr5_2024_25_g5.Infrastructure.Staff;

namespace lapr5_2024_25_g5.Infrastructure
{
    public class HospitalContext : DbContext
    {
        public DbSet<User> Users { get; set; }
        public DbSet<Domain.Staff.Staff> Staffs { get; set; }
        public DbSet<Domain.Patient.Patient> Patients { get; set; }
        public DbSet<Domain.OperationType.OperationType> OperationTypes { get; set; }
        public DbSet<Domain.Operation.Operation> Operations { get; set; }
        public DbSet<Domain.Appointment.Appointment> Appointments { get; set; }
        public DbSet<Domain.Room.Room> Rooms { get; set; }
        public DbSet<Domain.Specialization.Specialization> Specializations { get; set; }

        public HospitalContext(DbContextOptions<HospitalContext> options) : base(options) { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new PatientEntityTypeConfiguration());
            modelBuilder.ApplyConfiguration(new UserEntityTypeConfiguration());
            modelBuilder.ApplyConfiguration(new StaffEntityTypeConfiguration());
            modelBuilder.ApplyConfiguration(new OperationTypeEntityTypeConfiguration());
            modelBuilder.ApplyConfiguration(new OperationEntityTypeConfiguration());
            modelBuilder.ApplyConfiguration(new AppointmentEntityTypeConfiguration());
            modelBuilder.ApplyConfiguration(new RoomEntityTypeConfiguration());
            modelBuilder.ApplyConfiguration(new SpecializationEntityTypeConfiguration());
        }
    }
}