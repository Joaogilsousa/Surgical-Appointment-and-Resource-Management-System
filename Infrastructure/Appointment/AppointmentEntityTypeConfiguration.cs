using lapr5_2024_25_g5.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using lapr5_2024_25_g5.Domain.Appointment;
using lapr5_2024_25_g5.Domain.Operation;
using Newtonsoft.Json;

namespace lapr5_2024_25_g5.Infrastructure.Appointment
{
    public class AppointmentEntityTypeConfiguration : IEntityTypeConfiguration<Domain.Appointment.Appointment>
    {
        public void Configure(EntityTypeBuilder<Domain.Appointment.Appointment> builder)
        {
            builder.HasKey(a => a.Id);

            // Value converter for AppointmentID
            var appointmentIdConverter = new ValueConverter<AppointmentID, Guid>(
                id => id.Value,
                value => new AppointmentID(value)
            );

            
            var operatingTeamConverter = new ValueConverter<List<UserEmail>, string>(
                team => JsonConvert.SerializeObject(team.Select(email => email.Value).ToList()),
                json => JsonConvert.DeserializeObject<List<string>>(json).Select(email => new UserEmail(email)).ToList()
            );
            
            // Value converter for OperationID
            var operationIdConverter = new ValueConverter<OperationID, Guid>(
                id => id.Value,
                value => new OperationID(value)
            );

            builder.Property(a => a.Id)
                .HasConversion(appointmentIdConverter);

            builder.Property(a => a.OperationID)
                .HasConversion(operationIdConverter)
                .IsRequired();

            builder.Property(a => a.RoomID)
                .IsRequired()
                .HasMaxLength(50);

            builder.Property(a => a.DateTime)
                .IsRequired();

            builder.Property(a => a.Status)
                .IsRequired()
                .HasMaxLength(20);

            builder.Property(a => a.OperatingTeam)
                .HasConversion(operatingTeamConverter)
                .IsRequired();
            // Additional configurations if needed
        }
    }
}