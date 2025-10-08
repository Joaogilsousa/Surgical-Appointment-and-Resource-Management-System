using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Staff;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Newtonsoft.Json;

namespace lapr5_2024_25_g5.Infrastructure.Staff
{
    public class StaffEntityTypeConfiguration : IEntityTypeConfiguration<Domain.Staff.Staff>
    {
        public void Configure(EntityTypeBuilder<Domain.Staff.Staff> builder)
        {
            // Configure the primary key
            builder.HasKey(s => s.Id);

            // Value converter for LicenseNumber
            var licenseNumberConverter = new ValueConverter<LicenseNumber, string>(
                licenseNumber => licenseNumber.Value, // Convert LicenseNumber to string
                value => new LicenseNumber(value)      // Convert string back to LicenseNumber
            );

            builder.Property(s => s.Id)
                .HasConversion(licenseNumberConverter); // Apply the conversion

            // Value converter for UserEmail
            var userEmailConverter = new ValueConverter<UserEmail, string>(
                ue => ue.Value, // Convert UserEmail to string
                s => new UserEmail(s) // Convert string back to UserEmail
            );

            builder.Property(s => s.Email)
                .HasConversion(userEmailConverter); // Apply the conversion

            // Value converter for Phone
            var phoneConverter = new ValueConverter<Phone, string>(
                p => p.phoneNumber, // Convert Phone to string
                s => new Phone(s) // Convert string back to Phone
            );

            builder.Property(s => s.Phone)
                .HasConversion(phoneConverter); // Apply the conversion

            // Value converter for AvailabilitySlots
            var availabilitySlotsConverter = new ValueConverter<AvailabilitySlots, string>(
                slots => JsonConvert.SerializeObject(slots.Slots), // Serialize list of slots to JSON
                json => new AvailabilitySlots(JsonConvert.DeserializeObject<List<Slot>>(json)) // Deserialize JSON back to list of slots
            );
            builder.Property(s => s.AvailabilitySlots)
                .HasConversion(availabilitySlotsConverter); // Apply the conversion

            // Configure owned types and other properties as needed
            builder.OwnsOne(s => s.FullName);
            builder.OwnsOne(s => s.Specialization);

            // Define additional properties and configurations as needed
            builder.HasIndex(s => s.Email).IsUnique();
            builder.HasIndex(s => s.Phone).IsUnique();
        }
    }
}