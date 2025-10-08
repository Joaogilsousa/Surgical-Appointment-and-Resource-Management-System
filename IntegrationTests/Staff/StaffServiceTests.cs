using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Domain.Shared;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.Staff;
using lapr5_2024_25_g5.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Xunit;

namespace IntegrationTests.Staff
{
    public class StaffServiceIntegrationTests : IDisposable
    {
        private readonly ServiceProvider _serviceProvider;
        private readonly HospitalContext _context;
        private readonly IStaffService _staffService;

        public StaffServiceIntegrationTests()
        {
            var serviceCollection = new ServiceCollection();
            serviceCollection.AddDbContext<HospitalContext>(options =>
                options.UseInMemoryDatabase("TestDatabase"));
            serviceCollection.AddTransient<IStaffRepository, StaffRepository>();
            serviceCollection.AddTransient<IUnitOfWork, UnitOfWork>();
            serviceCollection.AddTransient<IStaffService, StaffService>();
            serviceCollection.AddLogging();

            var configuration = new ConfigurationBuilder()
                .AddJsonFile("appsettings.json")
                .Build();
            serviceCollection.AddSingleton<IConfiguration>(configuration);

            _serviceProvider = serviceCollection.BuildServiceProvider();
            _context = _serviceProvider.GetRequiredService<HospitalContext>();
            _staffService = _serviceProvider.GetRequiredService<IStaffService>();
        }

        [Fact]
        public async Task RegisterStaff_SuccessfulRegistration_ReturnsStaffDTO()
        {
            var createDto = new CreateStaffDTO
            {
                fullName = "John Doe",
                email = "john.doe@example.com",
                phone = "911791333",
                specialization = "Cardiology",
                availabilitySlots = new List<Slot>
                {
                    new Slot { StartTime = DateTime.Now, EndTime = DateTime.Now.AddHours(1) }
                }
            };

            var result = await _staffService.RegisterStaff(createDto);

            Assert.NotNull(result);
            Assert.Equal(createDto.fullName, result.fullName);
            Assert.Equal(createDto.email, result.email);
            Assert.Equal(createDto.phone, result.phone);
        }
        
        [Fact]
        public async Task UpdateStaff_SuccessfulUpdate_ReturnsStaffDTO()
        {
            var createDto = new CreateStaffDTO
            {
                fullName = "Alice Smith",
                email = "alice.smith@example.com",
                phone = "911212121",
                specialization = "Cardiology",
                availabilitySlots = new List<Slot>
                {
                    new Slot { StartTime = DateTime.Now, EndTime = DateTime.Now.AddHours(1) }
                }
            };

            var createdStaff = await _staffService.RegisterStaff(createDto);

            var updateDto = new UpdateStaffDTO
            {
                Phone = "911791333",
                Email = "alice.new@example.com",
                Specialization = "Cardiology",
                AvailabilitySlots = new List<SlotDTO>
                {
                    new SlotDTO { StartTime = DateTime.Now.AddHours(1), EndTime = DateTime.Now.AddHours(2) }
                }
            };

            var result = await _staffService.UpdateStaffAsync(Guid.Parse(createdStaff.licenseNumber), updateDto);

            Assert.NotNull(result);
            Assert.Equal(updateDto.Email, result.email);
            Assert.Equal(updateDto.Phone, result.phone);
            Assert.Equal(updateDto.Specialization, result.specialization);
        }

        [Fact]
        public async Task UpdateStaff_StaffNotFound_ThrowsException()
        {
            var updateDto = new UpdateStaffDTO
            {
                Phone = "911212133",
                Email = "nonexistent@example.com",
                Specialization = "Cardiology",
                AvailabilitySlots = new List<SlotDTO>()
            };

            var exception = await Assert.ThrowsAsync<Exception>(() =>
                _staffService.UpdateStaffAsync(Guid.NewGuid(), updateDto));

            Assert.Equal("Staff member not found", exception.Message);
        }
        
        public void Dispose()
        {
            _context.Database.EnsureDeleted();
            _context.Dispose();
            _serviceProvider.Dispose();
        }
    }
    
}
