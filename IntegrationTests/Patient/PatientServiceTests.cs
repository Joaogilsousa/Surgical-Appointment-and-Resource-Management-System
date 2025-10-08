/*using System;
using System.Globalization;
using System.Threading.Tasks;
using Domain.Shared;
using Hangfire;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Mappers;
using lapr5_2024_25_g5.Services;
using lapr5_2024_25_g5.Services.Notification;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Moq;
using Xunit;

namespace IntegrationTests.Patient
{
    public class PatientServiceIntegrationTests : IDisposable
    {
        private readonly ServiceProvider _serviceProvider;
        private readonly HospitalContext _context;
        private readonly IPatientService _patientService;

        public PatientServiceIntegrationTests()
        {
            var serviceCollection = new ServiceCollection();
            serviceCollection.AddDbContext<HospitalContext>(options =>
                options.UseInMemoryDatabase("PatientTestDatabase"));
            serviceCollection.AddTransient<IPatientRepository, PatientRepository>();
            serviceCollection.AddTransient<IUnitOfWork, UnitOfWork>();
            serviceCollection.AddTransient<IPatientService, PatientService>();
            serviceCollection.AddTransient<IUserRepository, UserRepository>();
            serviceCollection.AddTransient<IEmailService, EmailService>();
            serviceCollection.AddLogging();

            // Register IBackgroundJobClient
            var backgroundJobClientMock = new Mock<IBackgroundJobClient>();
            serviceCollection.AddSingleton(backgroundJobClientMock.Object);

            var configuration = new ConfigurationBuilder()
                .AddJsonFile("appsettings.json")
                .Build();
            serviceCollection.AddSingleton<IConfiguration>(configuration);

            _serviceProvider = serviceCollection.BuildServiceProvider();
            _context = _serviceProvider.GetRequiredService<HospitalContext>();
            _patientService = _serviceProvider.GetRequiredService<IPatientService>();
        }

        [Fact]
        public async Task RegisterPatient_SuccessfulRegistration_ReturnsPatientDTO()
        {
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };

            var result = await _patientService.RegisterPatient(createDto);

            Assert.NotNull(result);
            Assert.Equal(createDto.fullName, result.fullName);
            Assert.Equal(createDto.email, result.email);
            Assert.Equal(createDto.phone, result.phone);
        }
        
        [Fact]
        public async Task RegisterPatient_MissingEmail_ThrowsArgumentNullException()
        {
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = null, // Missing email
                emergencyContact = "Jane Doe",
            };

            await Assert.ThrowsAsync<ArgumentNullException>(() => _patientService.RegisterPatient(createDto));
        }

        [Fact]
        public async Task RegisterPatient_InvalidPhoneFormat_ThrowsArgumentException()
        {
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "InvalidPhone", // Invalid phone format
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };

            await Assert.ThrowsAsync<ArgumentException>(() => _patientService.RegisterPatient(createDto));
        }
        
        [Fact]
        public async Task GetPatients_ReturnsListOfPatientDTOs()
        {
            // Arrange
            var createDto1 = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            var createDto2 = new CreatePatientDTO
            {
                fullName = "Jane Smith",
                birthDate = "1985-05-15",
                gender = "Female",
                phone = "914208254",
                email = "jane.smith@example.com",
                emergencyContact = "John Smith",
            };
        
            await _patientService.RegisterPatient(createDto1);
            await _patientService.RegisterPatient(createDto2);
        
            // Act
            var result = await _patientService.GetPatients();
        
            // Assert
            Assert.NotNull(result);
            Assert.Equal(2, result.Count);
            Assert.Contains(result, p => p.fullName == createDto1.fullName && p.email == createDto1.email);
            Assert.Contains(result, p => p.fullName == createDto2.fullName && p.email == createDto2.email);
        }
        
        [Fact]
        public async Task GetPatients_NoPatients_ReturnsEmptyList()
        {
            // Act
            var result = await _patientService.GetPatients();
        
            // Assert
            Assert.NotNull(result);
            Assert.Empty(result);
        }
        
        [Fact]
        public async Task GetPatientByEmailAsync_ValidEmail_ReturnsPatientDTO()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe", };
        
            await _patientService.RegisterPatient(createDto);
        
            // Act
            var result = await _patientService.GetPatientByEmailAsync(createDto.email);
        
            // Assert
            Assert.NotNull(result);
            Assert.Equal(createDto.fullName, result.fullName);
            Assert.Equal(createDto.email, result.email);
        }
        
        [Fact]
        public async Task GetPatientByEmailAsync_InvalidEmail_ReturnsNull()
        {
            // Arrange
            var invalidEmail = "invalid.email@example.com";
        
            // Act
            var result = await _patientService.GetPatientByEmailAsync(invalidEmail);
        
            // Assert
            Assert.Null(result);
        }
        
        [Fact]
        public async Task UpdatePatientAsync_ValidData_UpdatesPatient()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            var registeredPatient = await _patientService.RegisterPatient(createDto);
        
            var updateDto = new UpdatePatientDTO
            {
                FullName = "John Doe Updated",
                Phone = "914208254",
                Email = "john.doe.updated@example.com",
                MedicalConditions = "None",
                EmergencyContact = "Jane Doe Updated"
            };
        
            // Act
            var updatedPatient = await _patientService.UpdatePatientAsync(new Guid(registeredPatient.medicalRecordNumber), updateDto);
        
            // Assert
            Assert.NotNull(updatedPatient);
            Assert.Equal(updateDto.FullName, updatedPatient.fullName);
            Assert.Equal(updateDto.Phone, updatedPatient.phone);
            Assert.Equal(updateDto.Email, updatedPatient.email);
            Assert.Equal(updateDto.EmergencyContact, updatedPatient.emergencyContact);
        }
        

        [Fact]
        public async Task UpdatePatientAsync_InvalidData_ThrowsArgumentException()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };

            var registeredPatient = await _patientService.RegisterPatient(createDto);

            var updateDto = new UpdatePatientDTO
            {
                FullName = "", // Invalid full name
                Phone = "914208254",
                Email = "john.doe.updated@example.com",
                MedicalConditions = "None",
                EmergencyContact = "Jane Doe Updated"
            };

            // Act & Assert
            await Assert.ThrowsAsync<ArgumentException>(() => _patientService.UpdatePatientAsync(new Guid(registeredPatient.medicalRecordNumber), updateDto));
        }
        
        [Fact]
        public async Task UpdatePatientHimselfAsync_ValidData_UpdatesPatient()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            var registeredPatient = await _patientService.RegisterPatient(createDto);
        
            var updateDto = new UpdatePatientDTO
            {
                FullName = "John Doe Updated",
                Phone = "914208254",
                Email = "john.doe.updated@example.com",
                MedicalConditions = "None",
                EmergencyContact = "Jane Doe Updated"
            };
        
            // Act
            var updatedPatient = await _patientService.UpdatePatientHimselfAsync(registeredPatient.email, updateDto);
        
            // Assert
            Assert.NotNull(updatedPatient);
            Assert.Equal(updateDto.FullName, updatedPatient.fullName);
            Assert.Equal(updateDto.Phone, updatedPatient.phone);
            Assert.Equal(updateDto.Email, updatedPatient.email);
            Assert.Equal(updateDto.EmergencyContact, updatedPatient.emergencyContact);
        }
        
        [Fact]
        public async Task UpdatePatientHimselfAsync_InvalidEmail_ThrowsArgumentException()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            var registeredPatient = await _patientService.RegisterPatient(createDto);
        
            var updateDto = new UpdatePatientDTO
            {
                FullName = "John Doe Updated",
                Phone = "914208254",
                Email = "john.doe.updated@example.com",
                MedicalConditions = "None",
                EmergencyContact = "Jane Doe Updated"
            };
        
            // Act & Assert
            var exception = await Assert.ThrowsAsync<Exception>(() => _patientService.UpdatePatientHimselfAsync("invalid.email@example.com", updateDto));
            Assert.IsType<Exception>(exception);
            Assert.Equal("Patient not found", exception.Message);
        }
        
        [Fact]
        public async Task DeletePatientByEmailAsync_ValidEmail_DeletesPatient()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            await _patientService.RegisterPatient(createDto);
        
            // Act
            var result = await _patientService.DeletePatientByEmailAsync(createDto.email);
        
            // Assert
            Assert.True(result);
        
            var deletedPatient = await _patientService.GetPatientByEmailAsync(createDto.email);
            Assert.Null(deletedPatient);
        }
        
        [Fact]
        public async Task DeletePatientByEmailAsync_InvalidEmail_ReturnsFalse()
        {
            // Act
            var result = await _patientService.DeletePatientByEmailAsync("invalid.email@example.com");
        
            // Assert
            Assert.False(result);
        }
        
        [Fact]
        public async Task SearchByNameAsync_ValidName_ReturnsPatientDTOs()
        {
            // Arrange
            var createDto1 = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            var createDto2 = new CreatePatientDTO
            {
                fullName = "Jane Doe",
                birthDate = "1985-05-15",
                gender = "Female",
                phone = "914208254",
                email = "jane.doe@example.com",
                emergencyContact = "John Doe",
            };
        
            await _patientService.RegisterPatient(createDto1);
            await _patientService.RegisterPatient(createDto2);
        
            // Act
            var result = await _patientService.SearchByNameAsync("Doe");
        
            // Assert
            Assert.NotNull(result);
            Assert.Equal(2, result.Count);
            Assert.Contains(result, p => p.fullName == createDto1.fullName);
            Assert.Contains(result, p => p.fullName == createDto2.fullName);
        }
        
        [Fact]
        public async Task SearchByNameAsync_InvalidName_ReturnsEmptyList()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            await _patientService.RegisterPatient(createDto);
        
            // Act
            var result = await _patientService.SearchByNameAsync("NonExistentName");
        
            // Assert
            Assert.NotNull(result);
            Assert.Empty(result);
        }
        
        [Fact]
        public async Task GetPatientByMedicalRecordNumberAsync_ValidMedicalRecordNumber_ReturnsPatientDTO()
        {
            // Arrange
            var createDto = new CreatePatientDTO
            {
                fullName = "John Doe",
                birthDate = "1990-01-01",
                gender = "Male",
                phone = "914208253",
                email = "john.doe@example.com",
                emergencyContact = "Jane Doe",
            };
        
            var registeredPatient = await _patientService.RegisterPatient(createDto);
        
            // Act
            var result = await _patientService.GetPatientByMedicalRecordNumberAsync(registeredPatient.medicalRecordNumber);
        
            // Assert
            Assert.NotNull(result);
            Assert.Equal(createDto.fullName, result.fullName);
            Assert.Equal(createDto.email, result.email);
        }
        
        [Fact]
        public async Task GetPatientByMedicalRecordNumberAsync_InvalidMedicalRecordNumber_ThrowsException()
        {
            // Arrange
            var invalidMedicalRecordNumber = "invalid-medical-record-number";
        
            // Act & Assert
            var exception = await Assert.ThrowsAsync<FormatException>(() => _patientService.GetPatientByMedicalRecordNumberAsync(invalidMedicalRecordNumber));
            Assert.Equal("Unrecognized Guid format.", exception.Message);
        }
        
        public void Dispose()
        {
            _context.Database.EnsureDeleted();
            _context.Dispose();
            _serviceProvider.Dispose();
        }
    }
}*/
