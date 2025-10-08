using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Room;
using lapr5_2024_25_g5.Domain.Staff;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Newtonsoft.Json;

namespace lapr5_2024_25_g5.Infrastructure.Room
{
   public class RoomEntityTypeConfiguration : IEntityTypeConfiguration<Domain.Room.Room>
    {
        public void Configure(EntityTypeBuilder<Domain.Room.Room> builder)
        {
            // Configure the primary key
            builder.HasKey(r => r.Id);

            // Value converter for RoomID
            builder.Property(r => r.Id)
                .HasConversion(
                    id => id.Value,                // Convert RoomID to string when saving
                    value => RoomID.FromValue(value) // Convert string back to RoomID when loading
                )
                .IsRequired(); // Apply the conversion

            // Value converter for AvailabilitySlots
            var availabilitySlotsConverter = new ValueConverter<AvailabilitySlots, string>(
                slots => JsonConvert.SerializeObject(slots.Slots), // Serialize list of slots to JSON
                json => new AvailabilitySlots(JsonConvert.DeserializeObject<List<Slot>>(json)) // Deserialize JSON back to list of slots
            );

            builder.Property(r => r.MaintenanceSlots)
                .HasConversion(availabilitySlotsConverter)
                .IsRequired(); // Apply the conversion
            
            builder.Property(r => r.eventSlots)
                .HasConversion(availabilitySlotsConverter)
                .IsRequired(); // Apply the conversion

            // Configure Type and Capacity
            builder.Property(r => r.Type).IsRequired();
            builder.Property(r => r.Capacity).IsRequired();

            // Value converter for RoomStatus (enum)
            builder.Property(r => r.CurrentStatus)
                .HasConversion(
                    status => status.ToString(), // Convert enum to string
                    value => Enum.Parse<RoomStatus>(value) // Convert string back to enum
                )
                .IsRequired();

            var equipmentConverter = new ValueConverter<AssignedEquipment, string>(
                equipment => JsonConvert.SerializeObject(equipment.EquipmentList), // Serialize list of equipment to JSON
                json => new AssignedEquipment(JsonConvert.DeserializeObject<List<string>>(json)) // Deserialize JSON back to list of equipment
            );

            var equipmentComparer = new ValueComparer<AssignedEquipment>(
                (c1, c2) => c1.EquipmentList.SequenceEqual(c2.EquipmentList),
                c => c.EquipmentList.Aggregate(0, (a, v) => HashCode.Combine(a, v.GetHashCode())),
                c => new AssignedEquipment(c.EquipmentList.ToList())
            );

            builder.Property(r => r.AssignedEquipment)
                .HasConversion(equipmentConverter)
                .Metadata
                .SetValueComparer(equipmentComparer);

        }
    }
}
