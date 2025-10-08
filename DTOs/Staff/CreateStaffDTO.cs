using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Staff;
using System.Collections.Generic;

namespace lapr5_2024_25_g5.DTOs
{
    public class CreateStaffDTO
    {
        public string fullName { get; set; }
        public string specialization { get; set; }
        public string email { get; set; }
        public string phone { get; set; }
        public List<Slot> availabilitySlots { get; set; } // Assuming availability slots are transferred as a list of DTOs

        public CreateStaffDTO() { }

        public CreateStaffDTO(string fullName, string specialization, string email, string phone, List<Slot> availabilitySlots)
        {
            this.fullName = fullName;
            this.specialization = specialization;
            this.email = email;
            this.phone = phone;
            this.availabilitySlots = availabilitySlots;
        }
    }
}