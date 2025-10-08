using System.ComponentModel.DataAnnotations.Schema;
using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Staff
{
    public class Staff : Entity<LicenseNumber>, IAggregateRoot
    {
        public FullName FullName { get; private set; }
        public Specialization Specialization { get; private set; }
        
        public UserEmail Email { get; private set; }
        public Phone Phone { get; private set; }
        public AvailabilitySlots AvailabilitySlots { get; private set; }

        // Parameterless constructor for EF Core
        public Staff() { }
        
        // Overload constructor that auto-generates LicenseNumber
        public Staff(FullName fullName, Specialization specialization, UserEmail email, Phone phone, AvailabilitySlots availabilitySlots)
        {
            this.FullName = fullName;
            this.Specialization = specialization;
            Id = new LicenseNumber(Guid.NewGuid().ToString());  // Auto-generate new LicenseNumber (as a Guid-based string)
            this.Email = email;
            this.Phone = phone;
            this.AvailabilitySlots = availabilitySlots ?? new AvailabilitySlots(); // Initialize to empty if null
        }

        // Constructor without availability slots (optional), auto-generates LicenseNumber
        public Staff(FullName fullName, Specialization specialization, UserEmail email, Phone phone)
        {
            this.FullName = fullName;
            this.Specialization = specialization;
            Id = new LicenseNumber(Guid.NewGuid().ToString());  // Auto-generate new LicenseNumber (as a Guid-based string)
            this.Email = email;
            this.Phone = phone;
            this.AvailabilitySlots = new AvailabilitySlots(new List<Slot>()); // Initialize to empty list of slots by default
        }
        
        public void SetAvailabilitySlots(AvailabilitySlots availabilitySlots)
        {
            this.AvailabilitySlots = availabilitySlots;
        }

        // Method to update full name
        public void UpdateFullName(string fullName)
        {
            this.FullName = new FullName(fullName);
        }

        // Method to update specialization
        public void UpdateSpecialization(string specialization)
        {
            this.Specialization = new Specialization(specialization);
        }

        // Method to update email
        public void UpdateEmail(string email)
        {
            this.Email = new UserEmail(email);
        }

        // Method to update phone number
        public void UpdatePhone(string phone)
        {
            this.Phone = new Phone(phone);
        }

        // Method to add availability slots
        public void AddAvailabilitySlot(DateTime startTime, DateTime endTime)
        {
            var slot = new Slot(startTime, endTime);
            this.AvailabilitySlots.AddSlot(slot);
        }

        // Method to remove availability slot
        public void RemoveAvailabilitySlot(Slot slot)
        {
            this.AvailabilitySlots.RemoveSlot(slot);
        }

        public void UpdateAvailabilitySlots(AvailabilitySlots newAvailabilitySlots)
        {
            if (newAvailabilitySlots == null || !newAvailabilitySlots.Slots.Any())
            {
                throw new ArgumentException("Availability slots cannot be empty.");
            }

            this.AvailabilitySlots = newAvailabilitySlots;
        }
    }
}
