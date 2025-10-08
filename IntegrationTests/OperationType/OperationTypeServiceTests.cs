using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Domain.Shared;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.DTOs.OperationType;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.OperationType;
using lapr5_2024_25_g5.Services.OperationType;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Xunit;

namespace IntegrationTests.OperationType
{
    public class OperationTypeServiceIntegrationTests : IDisposable
    {
        private readonly ServiceProvider _serviceProvider;
        private readonly HospitalContext _context;
        private readonly IOperationTypeService _operationTypeService;

        public OperationTypeServiceIntegrationTests()
        {
            var serviceCollection = new ServiceCollection();
            serviceCollection.AddDbContext<HospitalContext>(options =>
                options.UseInMemoryDatabase("TestDatabase"));
            serviceCollection.AddTransient<IOperationTypeRepository, OperationTypeRepository>();
            serviceCollection.AddTransient<IUnitOfWork, UnitOfWork>();
            serviceCollection.AddTransient<IOperationTypeService, OperationTypeService>();
            serviceCollection.AddLogging();

            var configuration = new ConfigurationBuilder()
                .AddJsonFile("appsettings.json")
                .Build();
            serviceCollection.AddSingleton<IConfiguration>(configuration);

            _serviceProvider = serviceCollection.BuildServiceProvider();
            _context = _serviceProvider.GetRequiredService<HospitalContext>();
            _operationTypeService = _serviceProvider.GetRequiredService<IOperationTypeService>();
        }

        [Fact]
        public async Task CreateOperationType_SuccessfulAddition_ReturnsOperationTypeDTO()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Test Operation",
                RequiredStaff = new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "DOCTOR", StaffSpecialization = "Cardiology" }
                },
                EstimatedDuration = TimeSpan.FromHours(1)
            };

            var result = await _operationTypeService.CreateOperationType(createDto);

            Assert.NotNull(result);
            Assert.Equal(createDto.OperationName, result.OperationName);
            Assert.Equal(createDto.RequiredStaff.Count, result.RequiredStaff.Count);
            Assert.Equal(createDto.EstimatedDuration, result.EstimatedDuration);
        }

        [Fact]
        public async Task CreateOperationType_OperationNameNotUnique_ThrowsException()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Duplicate Operation",
                RequiredStaff = new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "DOCTOR", StaffSpecialization = "Cardiology" }
                },
                EstimatedDuration = TimeSpan.FromHours(1)
            };

            await _operationTypeService.CreateOperationType(createDto);

            await Assert.ThrowsAsync<UniquArgumentException>(() => _operationTypeService.CreateOperationType(createDto));
        }

         
        [Fact]
        public async Task UpdateOperationType_SuccessfulUpdate_ReturnsOperationTypeDTO()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Initial Operation",
                RequiredStaff = new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "DOCTOR", StaffSpecialization = "Cardiology" }
                },
                EstimatedDuration = TimeSpan.FromHours(1)
            };
            var createdOperation = await _operationTypeService.CreateOperationType(createDto);

            var updateDto = new UpdateOperationTypeDTO(
                "Updated Operation",
                new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "NURSE", StaffSpecialization = "Neurology" }
                },
                TimeSpan.FromHours(2)
            );

            var result = await _operationTypeService.UpdateOperationType(updateDto, createdOperation.OperationTypeId);

            Assert.NotNull(result);
            Assert.Equal(updateDto.OperationName, result.OperationName);
            Assert.Equal(updateDto.RequiredStaff.Count, result.RequiredStaff.Count);
            Assert.Equal(updateDto.EstimatedDuration, result.EstimatedDuration);
        }

        [Fact]
        public async Task UpdateOperationType_OperationTypeNotFound_ThrowsInexistentObjectException()
        {
            var updateDto = new UpdateOperationTypeDTO(
                "Test Operation",
                new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "DOCTOR", StaffSpecialization = "Cardiology" }
                },
                TimeSpan.FromHours(1)
            );

            await Assert.ThrowsAsync<Exception>(() =>
                _operationTypeService.UpdateOperationType(updateDto, Guid.NewGuid().ToString()));
        }

        [Fact]
        public async Task MarkOperationTypeAsInactive_SuccessfulMarking_ReturnsTrue()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Test Operation",
                RequiredStaff = new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "DOCTOR", StaffSpecialization = "Cardiology" }
                },
                EstimatedDuration = TimeSpan.FromHours(1)
            };
            var createdOperation = await _operationTypeService.CreateOperationType(createDto);

            var result = await _operationTypeService.MarkOperationTypeAsInactive(createdOperation.OperationTypeId);

            Assert.True(result);
        }

        [Fact]
        public async Task MarkOperationTypeAsInactive_OperationTypeNotFound_ThrowsInexistentObjectException()
        {
            await Assert.ThrowsAsync<InexistentObjectException>(() =>
                _operationTypeService.MarkOperationTypeAsInactive(Guid.NewGuid().ToString()));
        }
        
        
        [Fact]
        public async Task CreateOperationType_InvalidEstimatedDuration_ThrowsArgumentException()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Test Operation",
                RequiredStaff = new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "DOCTOR", StaffSpecialization = "Cardiology" }
                },
                EstimatedDuration = TimeSpan.Zero // Invalid duration
            };

            await Assert.ThrowsAsync<ArgumentException>(() => _operationTypeService.CreateOperationType(createDto));
        }

        [Fact]
        public async Task CreateOperationType_NullRequiredStaffBySpecialization_ThrowsArgumentException()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Test Operation",
                RequiredStaff = null, // Invalid required staff
                EstimatedDuration = TimeSpan.FromHours(1)
            };

            await Assert.ThrowsAsync<ArgumentNullException>(() => _operationTypeService.CreateOperationType(createDto));
        }

        [Fact]
        public async Task CreateOperationType_EmptyRequiredStaffBySpecialization_ThrowsArgumentException()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Test Operation",
                RequiredStaff = new List<RequiredStaffDTO>(), // Invalid required staff
                EstimatedDuration = TimeSpan.FromHours(1)
            };

            await Assert.ThrowsAsync<ArgumentException>(() => _operationTypeService.CreateOperationType(createDto));
        }
        
        
        [Fact]
        public async Task CreateOperationType_InvalidRoleType_ThrowsArgumentException()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Test Operation",
                RequiredStaff = new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "INVALID_ROLE", StaffSpecialization = "Cardiology" } // Invalid role
                },
                EstimatedDuration = TimeSpan.FromHours(1)
            };

            await Assert.ThrowsAsync<ArgumentException>(() => _operationTypeService.CreateOperationType(createDto));
        }

        [Fact]
        public async Task CreateOperationType_InvalidSpecialization_ThrowsArgumentException()
        {
            var createDto = new CreateOperationTypeDTO
            {
                OperationName = "Test Operation",
                RequiredStaff = new List<RequiredStaffDTO>
                {
                    new RequiredStaffDTO { StaffRole = "DOCTOR", StaffSpecialization = "InvalidSpecialization" } // Invalid specialization
                },
                EstimatedDuration = TimeSpan.FromHours(1)
            };

            await Assert.ThrowsAsync<ArgumentException>(() => _operationTypeService.CreateOperationType(createDto));
        }

        public void Dispose()
        {
            _context.Database.EnsureDeleted();
            _context.Dispose();
            _serviceProvider.Dispose();
        }
        
    }
    
    
    
}