using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using lapr5_2024_25_g5.Domain.Patient; // Adjust as necessary
using lapr5_2024_25_g5.Domain; // Adjust as necessary

namespace lapr5_2024_25_g5.Infrastructure.Patient
{
    public class PatientEntityTypeConfiguration : IEntityTypeConfiguration<Domain.Patient.Patient>
    {
        public void Configure(EntityTypeBuilder<Domain.Patient.Patient> builder)
        {
            builder.HasKey(b => b.Id);

            // Value converter for MedicalRecordNumber
            var medicalRecordNumberConverter = new ValueConverter<MedicalRecordNumber, Guid>(
                m => m.AsGuid(),
                g => new MedicalRecordNumber(g)
            );

            builder.Property(p => p.Id)
                .HasConversion(medicalRecordNumberConverter);

            // Value converter for BirthDate
            var birthDateConverter = new ValueConverter<BirthDate, DateOnly>(
                b => b.birthDate, // Convert BirthDate to DateOnly
                d => new BirthDate(d) // Convert DateOnly back to BirthDate
            );

            builder.Property(p => p.birthDate)
                .HasConversion(birthDateConverter); // Apply the conversion

            // Value converter for UserEmail
            var userEmailConverter = new ValueConverter<UserEmail, string>(
                ue => ue.Value, // Convert UserEmail to string
                s => new UserEmail(s) // Convert string back to UserEmail
            );

            builder.Property(p => p.email)
                .HasConversion(userEmailConverter); // Apply the conversion

            // Value converter for Phone
            var phoneConverter = new ValueConverter<Phone, string>(
                p => p.phoneNumber, // Convert Phone to string
                s => new Phone(s) // Convert string back to Phone
            );

            builder.Property(p => p.phone)
                .HasConversion(phoneConverter); // Apply the conversion

            builder.Property(p => p.IsActive)
                .IsRequired();
            // Configure owned types

            builder.OwnsOne(p => p.fullName);
            builder.HasIndex(p => p.birthDate);
            builder.OwnsOne(p => p.gender);
            builder.HasIndex(p => p.phone).IsUnique();
            builder.HasIndex(p => p.email).IsUnique();
            builder.OwnsOne(p => p.medicalConditions);
            builder.OwnsOne(p => p.emergencyContact);
            builder.OwnsOne(p => p.appointmentHistory);
            builder.Ignore(p => p.password);

            
        }
    }
}