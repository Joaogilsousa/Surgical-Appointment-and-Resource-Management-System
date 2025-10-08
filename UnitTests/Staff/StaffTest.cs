using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;
using Xunit;
using System;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using FullName = lapr5_2024_25_g5.Domain.Staff.FullName;

namespace lapr5_2024_25_g5.UnitTests.Staff
{
    [Collection("StaffTests")]
    public class StaffTests
    {
        [Fact]
        public void Constructor_ValidParameters_ShouldCreateStaff()
        {
            // Arrange
            var fullName = new FullName("Alice Smith");
            var specialization = new Specialization("Cardiology");
            var email = new UserEmail("alice.smith@example.com");
            var phone = new Phone("912345678");
            var availabilitySlots = new AvailabilitySlots(new List<Slot>());

            // Act
            var staff = new Domain.Staff.Staff(fullName, specialization, email, phone, availabilitySlots);

            // Assert
            Assert.NotNull(staff);
            Assert.Equal(fullName, staff.FullName);
            Assert.Equal(specialization, staff.Specialization);
            Assert.Equal(email, staff.Email);
            Assert.Equal(phone, staff.Phone);
            Assert.NotNull(staff.AvailabilitySlots);
        }

        [Fact]
        public void UpdateFullName_ValidName_ShouldUpdateFullName()
        {
            // Arrange
            var staff = new Domain.Staff.Staff(new FullName("Alice Smith"), new Specialization("Cardiology"),
                new UserEmail("alice.smith@example.com"), new Phone("912345678"));
            var newFullName = "Alice Johnson";

            // Act
            staff.UpdateFullName(newFullName);

            // Assert
            Assert.Equal(new FullName(newFullName).fullName, staff.FullName.fullName);
        }

        [Fact]
        public void UpdateSpecialization_ValidSpecialization_ShouldUpdateSpecialization()
        {
            // Arrange
            var staff = new Domain.Staff.Staff(new FullName("Alice Smith"), new Specialization("Cardiology"),
                new UserEmail("alice.smith@example.com"), new Phone("912345678"));
            var newSpecialization = "Neurology";

            // Act
            staff.UpdateSpecialization(newSpecialization);

            // Assert
            Assert.Equal(new Specialization(newSpecialization).Area , staff.Specialization.Area);
        }

        [Fact]
        public void UpdateEmail_ValidEmail_ShouldUpdateEmail()
        {
            // Arrange
            var staff = new Domain.Staff.Staff(new FullName("Alice Smith"), new Specialization("Cardiology"),
                new UserEmail("alice.smith@example.com"), new Phone("912345678"));
            var newEmail = "alice.johnson@example.com";

            // Act
            staff.UpdateEmail(newEmail);

            // Assert
            Assert.Equal(new UserEmail(newEmail).Value, staff.Email.Value);
        }

        [Fact]
        public void UpdatePhone_ValidPhone_ShouldUpdatePhone()
        {
            // Arrange
            var staff = new Domain.Staff.Staff(new FullName("Alice Smith"), new Specialization("Cardiology"),
                new UserEmail("alice.smith@example.com"), new Phone("912345678"));
            var newPhone = "923456789";

            // Act
            staff.UpdatePhone(newPhone);

            // Assert
            Assert.Equal(new Phone(newPhone).phoneNumber, staff.Phone.phoneNumber);
        }

        [Fact]
        public void AddAvailabilitySlot_ValidSlot_ShouldAddSlot()
        {
            // Arrange
            var staff = new Domain.Staff.Staff(new FullName("Alice Smith"), new Specialization("Cardiology"),
                new UserEmail("alice.smith@example.com"), new Phone("912345678"));
            var startTime = DateTime.Now;
            var endTime = startTime.AddHours(1);

            // Act
            staff.AddAvailabilitySlot(startTime, endTime);

            // Assert
            Assert.Contains(staff.AvailabilitySlots.Slots, slot => slot.StartTime == startTime && slot.EndTime == endTime);
        }

        [Fact]
        public void RemoveAvailabilitySlot_ValidSlot_ShouldRemoveSlot()
        {
            // Arrange
            var startTime = DateTime.Now;
            var endTime = startTime.AddHours(1);
            var slot = new Slot(startTime, endTime);
            var availabilitySlots = new AvailabilitySlots(new List<Slot> { slot });
            var staff = new Domain.Staff.Staff(new FullName("Alice Smith"), new Specialization("Cardiology"),
                new UserEmail("alice.smith@example.com"), new Phone("912345678"), availabilitySlots);

            // Act
            staff.RemoveAvailabilitySlot(slot);

            // Assert
            Assert.DoesNotContain(slot, staff.AvailabilitySlots.Slots);
        }

        [Fact]
        public void UpdateAvailabilitySlots_ValidSlots_ShouldUpdateSlots()
        {
            // Arrange
            var staff = new Domain.Staff.Staff(new FullName("Alice Smith"), new Specialization("Cardiology"),
                new UserEmail("alice.smith@example.com"), new Phone("912345678"));
            var newAvailabilitySlots = new AvailabilitySlots(new List<Slot>
            {
                new Slot(DateTime.Now, DateTime.Now.AddHours(1))
            });

            // Act
            staff.UpdateAvailabilitySlots(newAvailabilitySlots);

            // Assert
            Assert.Equal(newAvailabilitySlots, staff.AvailabilitySlots);
        }

        [Fact]
        public void UpdateAvailabilitySlots_InvalidSlots_ShouldThrowException()
        {
            // Arrange
            var staff = new Domain.Staff.Staff(new FullName("Alice Smith"), new Specialization("Cardiology"),
                new UserEmail("alice.smith@example.com"), new Phone("912345678"));

            // Act & Assert
            Assert.Throws<ArgumentException>(() => staff.UpdateAvailabilitySlots(new AvailabilitySlots(new List<Slot>())));
        }
    }
}
