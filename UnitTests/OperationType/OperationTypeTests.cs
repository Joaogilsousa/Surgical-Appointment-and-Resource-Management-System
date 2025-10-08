using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Staff;
using System;
using System.Collections.Generic;
using lapr5_2024_25_g5.Domain;
using Xunit;

namespace Unit.Tests.Domain.OperationTypeTests
{
    [Collection("OperationTypeTests")]
    public class OperationTypeTests
    {
        [Fact]
        public void Constructor_ValidParameters_ShouldCreateOperationType()
        {
            // Arrange
            var operationName = "Test Operation";
            var requiredStaff = new List<RequiredStaff>
            {
                new RequiredStaff(RoleType.DOCTOR, new Specialization("Cardiology"))
            };
            var estimatedDuration = TimeSpan.FromHours(1);

            // Act
            var operationType = new OperationType(operationName, requiredStaff, estimatedDuration);

            // Assert
            Assert.NotNull(operationType);
            Assert.Equal(operationName, operationType.OperationName);
            Assert.Equal(requiredStaff, operationType.RequiredStaffBySpecialization);
            Assert.Equal(estimatedDuration, operationType.EstimatedDuration);
            Assert.True(operationType.IsActive);
        }

        [Fact]
        public void Constructor_NullRequiredStaff_ShouldThrowArgumentException()
        {
            // Arrange
            var operationName = "Test Operation";
            List<RequiredStaff> requiredStaff = null;
            var estimatedDuration = TimeSpan.FromHours(1);

            // Act, Assert
            Assert.Throws<ArgumentException>(() => new OperationType(operationName, requiredStaff, estimatedDuration));
        }

        [Fact]
        public void UpdateOperationName_ValidName_ShouldUpdateOperationName()
        {
            // Arrange
            var operationType = new OperationType("Initial Operation", new List<RequiredStaff>(), TimeSpan.FromHours(1));
            var newOperationName = "Updated Operation";

            // Act
            operationType.UpdateOperationName(newOperationName);

            // Assert
            Assert.Equal(newOperationName, operationType.OperationName);
        }

        [Fact]
        public void UpdateOperationName_InvalidName_ShouldThrowArgumentException()
        {
            // Arrange
            var operationType = new OperationType("Initial Operation", new List<RequiredStaff>(), TimeSpan.FromHours(1));
            string newOperationName = null;

            // Act, Assert
            Assert.Throws<ArgumentException>(() => operationType.UpdateOperationName(newOperationName));
        }

        [Fact]
        public void UpdateStaff_ValidStaff_ShouldUpdateRequiredStaff()
        {
            // Arrange
            var operationType = new OperationType("Test Operation", new List<RequiredStaff>(), TimeSpan.FromHours(1));
            var newRequiredStaff = new List<RequiredStaff>
            {
                new RequiredStaff(RoleType.DOCTOR, new Specialization("Cardiology"))
            };

            // Act
            operationType.UpdateStaff(newRequiredStaff);

            // Assert
            Assert.Equal(newRequiredStaff, operationType.RequiredStaffBySpecialization);
        }

        [Fact]
        public void UpdateStaff_InvalidStaff_ShouldThrowArgumentException()
        {
            // Arrange
            var operationType = new OperationType("Test Operation", new List<RequiredStaff>(), TimeSpan.FromHours(1));
            List<RequiredStaff> newRequiredStaff = null;

            // Act, Assert
            Assert.Throws<ArgumentException>(() => operationType.UpdateStaff(newRequiredStaff));
        }

        [Fact]
        public void UpdateEstimatedDuration_ValidDuration_ShouldUpdateEstimatedDuration()
        {
            // Arrange
            var operationType = new OperationType("Test Operation", new List<RequiredStaff>(), TimeSpan.FromHours(1));
            var newEstimatedDuration = TimeSpan.FromHours(2);

            // Act
            operationType.UpdateEstimatedDuration(newEstimatedDuration);

            // Assert
            Assert.Equal(newEstimatedDuration, operationType.EstimatedDuration);
        }

        [Fact]
        public void UpdateEstimatedDuration_InvalidDuration_ShouldThrowArgumentException()
        {
            // Arrange
            var operationType = new OperationType("Test Operation", new List<RequiredStaff>(), TimeSpan.FromHours(1));
            var newEstimatedDuration = TimeSpan.Zero;

            // Act, Assert
            Assert.Throws<ArgumentException>(() => operationType.UpdateEstimatedDuration(newEstimatedDuration));
        }

        [Fact]
        public void MarkAsInactive_ShouldSetIsActiveToFalse()
        {
            // Arrange
            var operationType = new OperationType("Test Operation", new List<RequiredStaff>(), TimeSpan.FromHours(1));

            // Act
            operationType.MarkAsInactive();

            // Assert
            Assert.False(operationType.IsActive);
        }
    }
}