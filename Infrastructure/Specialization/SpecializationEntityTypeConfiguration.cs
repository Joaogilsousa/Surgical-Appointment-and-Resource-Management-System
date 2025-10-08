using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Specialization;
using lapr5_2024_25_g5.Domain.Staff;
using Newtonsoft.Json;

namespace lapr5_2024_25_g5.Infrastructure.Specialization
{
    public class SpecializationEntityTypeConfiguration : IEntityTypeConfiguration<Domain.Specialization.Specialization>
    {
        public void Configure(EntityTypeBuilder<Domain.Specialization.Specialization> builder)
        {
            builder.HasKey(b => b.Id);

            // Value converter for OperationTypeID
            var specializationIdConverter = new ValueConverter<SpecializationID, string>(
                id => id.AsString(),
                value => new SpecializationID(value)
            );
            

            builder.Property(p => p.Id)
                .HasConversion(specializationIdConverter);

            builder.Property(p => p.SpecializationName)
                .IsRequired()
                .HasMaxLength(255);

            builder.HasIndex(p => p.SpecializationName)
                .IsUnique();

            // Additional configurations if needed
        }
    }
}