using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Staff;
using Newtonsoft.Json;

namespace lapr5_2024_25_g5.Infrastructure.OperationType
{
    public class OperationTypeEntityTypeConfiguration : IEntityTypeConfiguration<Domain.OperationType.OperationType>
    {
        public void Configure(EntityTypeBuilder<Domain.OperationType.OperationType> builder)
        {
            builder.HasKey(b => b.Id);

            // Value converter for OperationTypeID
            var operationTypeIdConverter = new ValueConverter<OperationTypeID, string>(
                id => id.AsString(),
                value => new OperationTypeID(value)
            );

            // Value converter for TimeSpan
            var timeSpanConverter = new ValueConverter<TimeSpan, long>(
                timeSpan => timeSpan.Ticks,
                ticks => TimeSpan.FromTicks(ticks)
            );

            // Value converter for RequiredStaffBySpecialization
            var requiredStaffConverter = new ValueConverter<List<RequiredStaff>, string>(
                staffList => JsonConvert.SerializeObject(staffList),
                json => JsonConvert.DeserializeObject<List<RequiredStaff>>(json)
            );

            builder.Property(p => p.Id)
                .HasConversion(operationTypeIdConverter);

            builder.Property(p => p.OperationName)
                .IsRequired()
                .HasMaxLength(100);

            builder.HasIndex(p => p.OperationName)
                .IsUnique();

            builder.Property(p => p.RequiredStaffBySpecialization)
                .HasConversion(requiredStaffConverter)
                .IsRequired();

            builder.Property(p => p.EstimatedDuration)
                .HasConversion(timeSpanConverter)
                .IsRequired();

            builder.Property(p => p.IsActive)
                .IsRequired();

            // Additional configurations if needed
        }
    }
}