using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Shared;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

public class UserEntityTypeConfiguration : IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder.HasKey(u => u.Id);

        // Value converter for UserID
        /*var userIdConverter = new ValueConverter<UserID, string>(
            id => id.AsString(),
            value => new UserID(value));

        // Value converter for UserEmail
        /*var userEmailConverter = new ValueConverter<UserEmail, string>(
            email => email.Value,
            value => new UserEmail(value)
        );
        */

        // Value converter for Password
        var passwordConverter = new ValueConverter<Password, string>(
            password => password.Value,
            value => new Password(value)
        );

        /*builder.Property(u => u.Id)
            .HasConversion(userIdConverter);*/
        
        builder.Property(b => b.Id)
            .HasConversion(
                v => v.AsGuid(),
                v => new UserID(v)
            ).ValueGeneratedOnAdd();

        builder.Property(u => u.Email)
            .HasConversion(
                s => s.Value,
                s => new UserEmail(s))
            .IsRequired()
            .HasMaxLength(100);

  

        builder.Property(u => u.Name)
            .IsRequired()
            .HasMaxLength(100);

        builder.Property(u => u.Role)
            .IsRequired()
            .HasMaxLength(50)
            .HasConversion(
                v => v.ToString(),
                v => (RoleType)Enum.Parse(typeof(RoleType), v)
            );
    }
}