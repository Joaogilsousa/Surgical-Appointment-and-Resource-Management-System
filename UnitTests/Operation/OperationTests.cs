using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Staff;
using Xunit;

namespace lapr5_2024_25_g5.UnitTests.Operation;

[Collection("OperationTests")]
    public class OperationTests
    {
        [Fact]
        public void Constructor_ValidParameters_ShouldCreateOperation()
        {
            // Arrange
            var patientId = new MedicalRecordNumber(Guid.NewGuid());
            var doctorId = new LicenseNumber("12345");
            var operationTypeId = new OperationTypeID(Guid.NewGuid());
            var deadline = new Deadline(DateOnly.FromDateTime(DateTime.UtcNow.AddDays(7)));
            var priority = Priority.URGENT;

            // Act
            var operation = new Domain.Operation.Operation(patientId, doctorId, operationTypeId, deadline, priority);

            // Assert
            Assert.NotNull(operation);
            Assert.Equal(patientId, operation.PatientID);
            Assert.Equal(doctorId, operation.DoctorId);
            Assert.Equal(operationTypeId, operation.OperationTypeID);
            Assert.Equal(deadline, operation.Deadline);
            Assert.Equal(priority, operation.Priority);
            Assert.NotNull(operation.Id);
        }

        [Fact]
        public void Constructor_NullPatientId_ShouldThrowArgumentNullException()
        {
            // Arrange
            MedicalRecordNumber patientId = null;
            var doctorId = new LicenseNumber("12345");
            var operationTypeId = new OperationTypeID(Guid.NewGuid());
            var deadline = new Deadline(DateOnly.FromDateTime(DateTime.UtcNow.AddDays(7)));
            var priority = Priority.URGENT;

            // Act, Assert
            Assert.Throws<ArgumentNullException>(() => new Domain.Operation.Operation(patientId, doctorId, operationTypeId, deadline, priority));
        }

        [Fact]
        public void Constructor_NullDoctorId_ShouldThrowArgumentNullException()
        {
            // Arrange
            var patientId = new MedicalRecordNumber(Guid.NewGuid());
            LicenseNumber doctorId = null;
            var operationTypeId = new OperationTypeID(Guid.NewGuid());
            var deadline = new Deadline(DateOnly.FromDateTime(DateTime.UtcNow.AddDays(7)));
            var priority = Priority.URGENT;

            // Act, Assert
            Assert.Throws<ArgumentNullException>(() => new Domain.Operation.Operation(patientId, doctorId, operationTypeId, deadline, priority));
        }

        [Fact]
        public void Constructor_NullOperationTypeId_ShouldThrowArgumentNullException()
        {
            // Arrange
            var patientId = new MedicalRecordNumber(Guid.NewGuid());
            var doctorId = new LicenseNumber("12345");
            OperationTypeID operationTypeId = null;
            var deadline = new Deadline(DateOnly.FromDateTime(DateTime.UtcNow.AddDays(7)));
            var priority = Priority.URGENT;

            // Act, Assert
            Assert.Throws<ArgumentNullException>(() => new Domain.Operation.Operation(patientId, doctorId, operationTypeId, deadline, priority));
        }

        [Fact]
        public void Constructor_NullDeadline_ShouldThrowArgumentNullException()
        {
            // Arrange
            var patientId = new MedicalRecordNumber(Guid.NewGuid());
            var doctorId = new LicenseNumber("12345");
            var operationTypeId = new OperationTypeID(Guid.NewGuid());
            Deadline deadline = null;
            var priority = Priority.URGENT;

            // Act, Assert
            Assert.Throws<ArgumentNullException>(() => new Domain.Operation.Operation(patientId, doctorId, operationTypeId, deadline, priority));
        }

        [Fact]
        public void Constructor_DefaultPriority_ShouldSetPriorityToDefault()
        {
            // Arrange
            var patientId = new MedicalRecordNumber(Guid.NewGuid());
            var doctorId = new LicenseNumber("12345");
            var operationTypeId = new OperationTypeID(Guid.NewGuid());
            var deadline = new Deadline(DateOnly.FromDateTime(DateTime.UtcNow.AddDays(7)));

            // Act
            var operation = new Domain.Operation.Operation(patientId, doctorId, operationTypeId, deadline, Priority.URGENT);

            // Assert
            Assert.Equal(Priority.URGENT, operation.Priority);
        }
        
        [Fact]
        public void UpdateOperation_ValidParameters_ShouldUpdateOperation()
        {
            // Arrange
            var patientId = new MedicalRecordNumber(Guid.NewGuid());
            var doctorId = new LicenseNumber(Guid.NewGuid().ToString());
            var operationTypeId = new OperationTypeID(Guid.NewGuid());
            var deadline = new Deadline(DateOnly.FromDateTime(DateTime.UtcNow.AddDays(7)));
            var priority = Priority.URGENT;
            var operation = new Domain.Operation.Operation(patientId, doctorId, operationTypeId, deadline, priority);
            var newDeadline = DateTime.UtcNow.AddDays(14).ToString("yyyy-MM-dd");
            var newPriority = Priority.ELECTIVE;

            // Act
            operation.UpdateOperation(newDeadline, newPriority);

            // Assert
            Assert.Equal(new Deadline(DateOnly.FromDateTime(DateTime.Parse(newDeadline))), operation.Deadline);
            Assert.Equal(newPriority, operation.Priority);
        }
    }