using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using lapr5_2024_25_g5.Domain.Operation;

namespace lapr5_2024_25_g5.Infrastructure.Operation
{
    public class OperationEntityTypeConfiguration : IEntityTypeConfiguration<Domain.Operation.Operation>
    {
        public void Configure(EntityTypeBuilder<Domain.Operation.Operation> builder)
        {
            // Set the table name
            builder.ToTable("Operations");

            // Set the primary key with a value converter for OperationID
            builder.HasKey(o => o.Id);
            
            builder.Property(o => o.Id)
                .IsRequired()
                .HasConversion(
                    id => id.AsString(), // Convert OperationID to string for storage
                    value => new Domain.Operation.OperationID(value) // Convert back from string to OperationID
                );

            // Configure the PatientID as required
            builder.Property(o => o.PatientID)
                .IsRequired()
                .HasConversion(
                    id => id.AsGuid(), // Convert to GUID for the database
                    value => new Domain.Patient.MedicalRecordNumber(value) // Convert back to MedicalRecordNumber
                );

            // Configure the DoctorId as required
            builder.Property(o => o.DoctorId)
                .IsRequired()
                .HasConversion(
                    id => id.AsString(), // Convert to string for the database
                    value => new Domain.Staff.LicenseNumber(value) // Convert back to LicenseNumber
                );

            // Configure the OperationTypeID as required
            builder.Property(o => o.OperationTypeID)
                .IsRequired()
                .HasConversion(
                    id => id.AsString(), // Convert to string for the database
                    value => new Domain.OperationType.OperationTypeID(value) // Convert back to OperationTypeID
                );

            // Configure the Deadline
            builder.Property(o => o.Deadline)
                .IsRequired()
                .HasConversion(
                    deadline => deadline.deadline.ToDateTime(TimeOnly.MinValue), // Store DateOnly as DateTime
                    value => new Deadline(DateOnly.FromDateTime(value)) // Convert back to Deadline
                );

            builder.Property(o => o.Priority)
                .IsRequired()
                .HasConversion(
                    priority => priority.ToString(), // Convert enum to string for storage
                    value => (Priority)Enum.Parse(typeof(Priority), value) // Convert back from string to enum
                );
            // Add any additional configurations if needed
        }
    }
}
