using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.DTOs
{
    public class StaffDTO
    {
        public String fullName { get; set; }
        public String specialization { get; set; }
        public String licenseNumber { get; set; }
        public String email { get; set; }
        public String phone { get; set; }
        public List<Slot> availabilitySlots { get; set; }

        public StaffDTO() { }

        public StaffDTO(string fullName, string specialization, string licenseNumber, string email, string phone, List<Slot> availabilitySlots)
        {
            this.fullName = fullName;
            this.specialization = specialization;
            this.licenseNumber = licenseNumber;
            this.email = email;
            this.phone = phone;
            this.availabilitySlots = availabilitySlots;
        }
    }
}