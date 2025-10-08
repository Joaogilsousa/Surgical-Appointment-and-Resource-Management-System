using lapr5_2024_25_g5.Domain.Room;
using lapr5_2024_25_g5.DTOs.Room;
using System.Collections.Generic;
using System.Linq;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Mappers.Room
{
    public class RoomMapper
    {
        public Domain.Room.Room ToEntity(RoomDTO dto)
        {
            // Create a list for maintenance slots
            List<Slot> maintenanceSlots = new List<Slot>();

            // Populate the maintenance slots list
            foreach (var slot in dto.MaintenanceSlots)
            {
                var maintenanceSlot = new Slot(slot.StartTime, slot.EndTime);
                maintenanceSlots.Add(maintenanceSlot);
            }

            // Create an instance of AvailabilitySlots using the list
            var maintenanceSlotsObj = new AvailabilitySlots(maintenanceSlots);

            return new Domain.Room.Room(
                dto.Type,
                dto.Capacity,
                new AssignedEquipment(dto.AssignedEquipment),
                maintenanceSlotsObj
            );
        }

        public RoomDTO ToDto(Domain.Room.Room entity)
        {
            // Create a list for maintenance slots DTOs
            List<SlotDTO> maintenanceSlotDTOs = new List<SlotDTO>();

            // Populate the DTOs for maintenance slots
            foreach (var slot in entity.MaintenanceSlots.Slots)
            {
                var maintenanceSlotDTO = new SlotDTO
                {
                    StartTime = slot.StartTime,
                    EndTime = slot.EndTime
                };
                maintenanceSlotDTOs.Add(maintenanceSlotDTO);
            }
            
            
            List<SlotDTO> eventSlotDTOs = new List<SlotDTO>();
            foreach (var slot in entity.eventSlots.Slots)
            {
                var eventSlotDTO = new SlotDTO
                {
                    StartTime = slot.StartTime,
                    EndTime = slot.EndTime
                };
                eventSlotDTOs.Add(eventSlotDTO);
            }


            return new RoomDTO
            {
                Id = entity.Id.Value,
                Capacity = entity.Capacity,
                CurrentStatus = entity.CurrentStatus.ToString(),
                MaintenanceSlots = maintenanceSlotDTOs,
                Type = entity.Type,
                EventSlots = eventSlotDTOs,
                AssignedEquipment = entity.AssignedEquipment.EquipmentList
            };
        }
    }
}