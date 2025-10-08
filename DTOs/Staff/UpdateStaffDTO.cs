namespace lapr5_2024_25_g5.DTOs
{
    public class UpdateStaffDTO
    {
        // Contact Information
        public string Phone { get; set; }
        public string Email { get; set; }

        // Specialization
        public string Specialization { get; set; }

        // Availability Slots (List of slots with start and end times)
        public List<SlotDTO> AvailabilitySlots { get; set; }
    }

    // SlotDTO class to represent a time slot
    public class SlotDTO
    {
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
    }
}