using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs;
using System.Collections.Generic;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using FullName = lapr5_2024_25_g5.Domain.Staff.FullName;

namespace lapr5_2024_25_g5.Mappers
{
    public class StaffMapper : IStaffMapper
    {
        public StaffMapper() { }

        public Staff ToEntity(StaffDTO dto)
        {
            // Create a list for availability slots
            List<Slot> availabilitySlots = new List<Slot>();

            // Populate the availability slots list
            foreach (var slot in dto.availabilitySlots)
            {
                var availabilitySlot = new Slot(slot.StartTime, slot.EndTime);
                availabilitySlots.Add(availabilitySlot);
            }

            // Create an instance of AvailabilitySlots using the list
            var availabilitySlotsObj = new AvailabilitySlots(availabilitySlots);

            return new Staff( new FullName(dto.fullName),
                new Domain.Staff.Specialization(dto.specialization),
                new UserEmail(dto.email),
                new Phone(dto.phone),
                availabilitySlotsObj // Create and assign AvailabilitySlots
                
            );
        }

        public Staff ToEntity(CreateStaffDTO createDto)
        {
            // Create a list for availability slots
            List<Slot> availabilitySlots = new List<Slot>();

            // Populate the availability slots list
            foreach (var slot in createDto.availabilitySlots)
            {
                var availabilitySlot = new Slot(slot.StartTime, slot.EndTime);
                availabilitySlots.Add(availabilitySlot);
            }

            // Use the constructor that auto-generates the LicenseNumber
            return new Staff(
                new FullName(createDto.fullName),
                new Domain.Staff.Specialization(createDto.specialization),
                new UserEmail(createDto.email),
                new Phone(createDto.phone),
                new AvailabilitySlots(availabilitySlots) // Create and assign AvailabilitySlots
            );
        }

        public StaffDTO ToDto(Staff entity)
        {
            // Create a list for availability slots DTOs
            List<Slot> availabilitySlotDTOs = new List<Slot>();

            // Populate the DTOs for availability slots
            foreach (var slot in entity.AvailabilitySlots.Slots)
            {
                var availabilitySlotDTO = new Slot
                {
                    StartTime = slot.StartTime,
                    EndTime = slot.EndTime
                };
                availabilitySlotDTOs.Add(availabilitySlotDTO);
            }

            return new StaffDTO(
                entity.FullName.fullName,
                entity.Specialization.Area,
                entity.Id.AsString(), // Use the LicenseNumber as the ID
                entity.Email.Value,
                entity.Phone.phoneNumber,
                availabilitySlotDTOs // Pass the list of availability slot DTOs
            );
        }

        public Staff toEntity(CreateStaffDTO createDto)
        {
            throw new NotImplementedException();
        }
    }
}
