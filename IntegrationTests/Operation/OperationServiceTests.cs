using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Domain.Shared;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs.Operation;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.Operation;
using lapr5_2024_25_g5.Infrastructure.OperationType;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Infrastructure.Staff;
using lapr5_2024_25_g5.Services.Operation;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Xunit;
using FullName = lapr5_2024_25_g5.Domain.Staff.FullName;

namespace IntegrationTests.Operation
{
    public class OperationServiceIntegrationTests : IDisposable
    {
        private readonly ServiceProvider _serviceProvider;
        private readonly HospitalContext _context;
        private readonly IOperationService _operationService;

        public OperationServiceIntegrationTests()
        {
            var serviceCollection = new ServiceCollection();
    
            // Add in-memory database
            serviceCollection.AddDbContext<HospitalContext>(options =>
                options.UseInMemoryDatabase("OperationTestDatabase"));
    
            // Add configuration
            var configuration = new ConfigurationBuilder()
                .AddInMemoryCollection(new Dictionary<string, string>())  // Optional: Add any required settings here
                .Build();
            serviceCollection.AddSingleton<IConfiguration>(configuration);
    
            // Add other services
            serviceCollection.AddTransient<IOperationRepository, OperationRepository>();
            serviceCollection.AddTransient<IUnitOfWork, UnitOfWork>();
            serviceCollection.AddTransient<IStaffRepository, StaffRepository>();
            serviceCollection.AddTransient<IPatientRepository, PatientRepository>();
            serviceCollection.AddTransient<IOperationTypeRepository, OperationTypeRepository>();
            serviceCollection.AddTransient<IOperationService, OperationService>();
            serviceCollection.AddLogging();

            _serviceProvider = serviceCollection.BuildServiceProvider();
            _context = _serviceProvider.GetRequiredService<HospitalContext>();
            _operationService = _serviceProvider.GetRequiredService<IOperationService>();
        }

        [Fact]
        public async Task RegisterOperation_ValidStaffAndType_SuccessfulRegistration()
        {
            // Arrange
            var staff = CreateStaff("john.doe@example.com", "John Doe", "Cardiology", RoleType.DOCTOR);
            var operationType =
                CreateOperationType("Heart Surgery", RoleType.DOCTOR, "Cardiology", TimeSpan.FromHours(3));
            _context.Staffs.Add(staff);
            _context.OperationTypes.Add(operationType);
            await _context.SaveChangesAsync();

            var createDto = new CreateOperationDTO
            {
                patientId = Guid.NewGuid().ToString(),
                operationTypeId = operationType.Id.AsString(),
                deadline = "2024-10-30",
                priority = Priority.URGENT
            };

            // Act
            var result = await _operationService.RegisterOperation(createDto, staff.Email.Value);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(createDto.operationTypeId, result.operationTypeId);
            Assert.Equal(createDto.priority, result.priority);
            Assert.True(operationType.IsActive);
        }

        [Fact]
        public async Task RegisterOperation_NoMatchingDoctor_ThrowsArgumentException()
        {
            // Arrange
            var staff = CreateStaff("no.match@example.com", "Jane Doe", "Orthopedics", RoleType.DOCTOR);
            var operationType =
                CreateOperationType("Heart Surgery", RoleType.DOCTOR, "Cardiology", TimeSpan.FromHours(3));
            _context.Staffs.Add(staff);
            _context.OperationTypes.Add(operationType);
            await _context.SaveChangesAsync();

            var createDto = new CreateOperationDTO
            {
                patientId = Guid.NewGuid().ToString(),
                operationTypeId = operationType.Id.AsString(),
                deadline = "2024-10-30",
                priority = Priority.URGENT
            };

            // Act & Assert
            await Assert.ThrowsAsync<ArgumentException>(() =>
                _operationService.RegisterOperation(createDto, staff.Email.Value));
        }

        [Fact]
        public async Task GetOperations_ReturnsOperationsList()
        {
            // Arrange
            var staff = CreateStaff("staff@example.com", "Doctor Staff", "Cardiology", RoleType.DOCTOR);
            var operationType =
                CreateOperationType("Cancer Surgery", RoleType.DOCTOR, "Cardiology", TimeSpan.FromHours(2));
            _context.Staffs.Add(staff);
            _context.OperationTypes.Add(operationType);
            await _context.SaveChangesAsync();

            var createDto = new CreateOperationDTO
            {
                patientId = Guid.NewGuid().ToString(),
                operationTypeId = operationType.Id.AsString(),
                deadline = "2024-10-30",
                priority = Priority.URGENT
            };

            await _operationService.RegisterOperation(createDto, staff.Email.Value);

            // Act
            var operations = await _operationService.GetOperations();

            // Assert
            Assert.NotEmpty(operations);
            Assert.Contains(operations, o => o.operationTypeId == operationType.Id.AsString());
        }

        [Fact]
        public async Task DeleteOperation_ExistingOperation_RemovesOperation()
        {
            // Arrange
            var staff = CreateStaff("delete@example.com", "Doctor Delete", "Cardiology", RoleType.DOCTOR);
            var operationType =
                CreateOperationType("Cardiac Surgery", RoleType.DOCTOR, "Cardiology", TimeSpan.FromHours(4));
            _context.Staffs.Add(staff);
            _context.OperationTypes.Add(operationType);
            await _context.SaveChangesAsync();

            var createDto = new CreateOperationDTO
            {
                patientId = Guid.NewGuid().ToString(),
                operationTypeId = operationType.Id.AsString(),
                deadline = "2024-10-30",
                priority = Priority.URGENT
            };

            var registeredOperation = await _operationService.RegisterOperation(createDto, staff.Email.Value);
            await _operationService.DeleteOperation(new Guid(registeredOperation.operationId));

            // Act
            var operations = await _operationService.GetOperations();

            // Assert
            Assert.DoesNotContain(operations, o => o.operationId == registeredOperation.operationId);
        }

        private lapr5_2024_25_g5.Domain.Staff.Staff CreateStaff(string email, string fullName, string specialization,
            RoleType role)
        {
            return new lapr5_2024_25_g5.Domain.Staff.Staff(
                new FullName(fullName),
                new Specialization(specialization),
                new UserEmail(email),
                new Phone("914208253"),
                new AvailabilitySlots());
        }

        private lapr5_2024_25_g5.Domain.OperationType.OperationType CreateOperationType(string name, RoleType role,
            string specializationArea, TimeSpan estimatedDuration)
        {
            var requiredStaff = new RequiredStaff(role, new Specialization(specializationArea));
            return new lapr5_2024_25_g5.Domain.OperationType.OperationType(
                name,
                new List<RequiredStaff> { requiredStaff },
                estimatedDuration);
        }

        public void Dispose()
        {
            _context.Database.EnsureDeleted();
            _context.Dispose();
            _serviceProvider.Dispose();
        }
    }
}