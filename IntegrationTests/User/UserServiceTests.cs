using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Domain.Shared;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Infrastructure.Staff;
using lapr5_2024_25_g5.Services;
using lapr5_2024_25_g5.Services.Notification;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Moq;
using Xunit;

namespace lapr5_2024_25_g5.IntegrationTests.User
{
    public class UserServiceTests
    {
        private readonly Mock<IUnitOfWork> _unitOfWorkMock;
        private readonly Mock<IUserRepository> _userRepositoryMock;
        private readonly Mock<IPatientRepository> _patientRepositoryMock;
        private readonly Mock<IStaffRepository> _staffRepositoryMock;
        private readonly Mock<ILogger<IUserService>> _loggerMock;
        private readonly Mock<IConfiguration> _configMock;
        private readonly UserService _userService;

        public UserServiceTests()
        {
            _unitOfWorkMock = new Mock<IUnitOfWork>();
            _userRepositoryMock = new Mock<IUserRepository>();
            _staffRepositoryMock = new Mock<IStaffRepository>();

            _loggerMock = new Mock<ILogger<IUserService>>();
            _configMock = new Mock<IConfiguration>();
            _patientRepositoryMock = new Mock<IPatientRepository>();
            _userService = new UserService(
                _unitOfWorkMock.Object,
                _userRepositoryMock.Object,
                _patientRepositoryMock.Object,
                _staffRepositoryMock.Object,
                _loggerMock.Object,
                _configMock.Object
            );
        }

        [Fact]
        public async Task RegisterBackOfficeUser_ShouldRegisterUser_WhenValidData()
        {
            // Arrange
            var dto = new CreateUserDTO
            {
                Name = "John Doe",
                Email = "johndoe@gmail.com",
                Role = "nurse"
            };

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(dto.Email))
                .ReturnsAsync((Domain.User)null);

            _staffRepositoryMock.Setup(repo => repo.SearchByEmailAsync(dto.Email))
                .ReturnsAsync(new Staff());

            // Act
            var result = await _userService.RegisterBackOfficeUser(dto);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(dto.Email, result.Email);
            _userRepositoryMock.Verify(repo => repo.AddAsync(It.IsAny<Domain.User>()), Times.Once);
            _unitOfWorkMock.Verify(uow => uow.CommitAsync(), Times.Once);
        }

        [Fact]
        public async Task RegisterBackOfficeUser_ShouldThrowException_WhenUserAlreadyExists()
        {
            // Arrange
            var dto = new CreateUserDTO
            {
                Name = "John Doe",
                Email = "john.doe@example.com",
                Role = "nurse"
            };

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(dto.Email))
                .ReturnsAsync(new Domain.User());

            // Act & Assert
            await Assert.ThrowsAsync<UniquArgumentException>(() => _userService.RegisterBackOfficeUser(dto));
        }

        [Fact]
        public async Task RegisterBackOfficeUser_ShouldThrowException_WhenStaffProfileNotFound()
        {
            // Arrange
            var dto = new CreateUserDTO
            {
                Name = "John Doe",
                Email = "john.doe@example.com",
                Role = "nurse"
            };

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(dto.Email))
                .ReturnsAsync((Domain.User)null);

            _staffRepositoryMock.Setup(repo => repo.SearchByEmailAsync(dto.Email))
                .ReturnsAsync((Staff)null);

            // Act & Assert
            await Assert.ThrowsAsync<InexistentObjectException>(() => _userService.RegisterBackOfficeUser(dto));
        }

        [Fact]
        public async Task RegisterPatientUser_ShouldRegisterUser_WhenValidData()
        {
            // Arrange
            var dto = new CreatePatientUserDto
            {
                Name = "Jane Doe",
                Email = "janedoe@gmail.com"
            };

            _patientRepositoryMock.Setup(repo => repo.GetByEmailAsync(dto.Email))
                .ReturnsAsync(new Patient());

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(dto.Email))
                .ReturnsAsync((Domain.User)null);

            // Act
            var result = await _userService.RegisterPatientUser(dto);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(dto.Email, result.Email);
            _userRepositoryMock.Verify(repo => repo.AddAsync(It.IsAny<Domain.User>()), Times.Once);
            _unitOfWorkMock.Verify(uow => uow.CommitAsync(), Times.Once);
        }

        [Fact]
        public async Task RegisterPatientUser_ShouldThrowException_WhenPatientProfileNotFound()
        {
            // Arrange
            var dto = new CreatePatientUserDto
            {
                Name = "Jane Doe",
                Email = "janedoe@gmail.com"
            };

            _patientRepositoryMock.Setup(repo => repo.GetByEmailAsync(dto.Email))
                .ReturnsAsync((Patient)null);

            // Act & Assert
            await Assert.ThrowsAsync<InexistentObjectException>(() => _userService.RegisterPatientUser(dto));
        }

        [Fact]
        public async Task RegisterPatientUser_ShouldThrowException_WhenUserAlreadyExists()
        {
            // Arrange
            var dto = new CreatePatientUserDto
            {
                Name = "Jane Doe",
                Email = "janedoe@gmail.com"
            };

            _patientRepositoryMock.Setup(repo => repo.GetByEmailAsync(dto.Email))
                .ReturnsAsync(new Patient());

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(dto.Email))
                .ReturnsAsync(new Domain.User());

            // Act & Assert
            await Assert.ThrowsAsync<UniquArgumentException>(() => _userService.RegisterPatientUser(dto));
        }

        [Fact]
        public async Task DeleteUserByEmailAsync_ShouldDeleteUser_WhenUserExists()
        {
            // Arrange
            var email = "johndoe@gmail.com";
            var user = new Domain.User { Email = new UserEmail(email) };

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(email))
                .ReturnsAsync(user);

            // Act
            var result = await _userService.DeleteUserByEmailAsync(email);

            // Assert
            Assert.True(result);
            _userRepositoryMock.Verify(repo => repo.Remove(user), Times.Once);
            _unitOfWorkMock.Verify(uow => uow.CommitAsync(), Times.Once);
        }

        [Fact]
        public async Task DeleteUserByEmailAsync_ShouldThrowException_WhenUserNotFound()
        {
            // Arrange
            var email = "johndoe@gmail.com";

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(email))
                .ReturnsAsync((Domain.User)null);

            // Act & Assert
            await Assert.ThrowsAsync<InexistentObjectException>(() => _userService.DeleteUserByEmailAsync(email));
        }

        [Fact]
        public async Task GetUserByEmailAsync_ShouldReturnUser_WhenUserExists()
        {
            // Arrange
            var email = "johndoe@gmail.com";
            var user = new Domain.User { Email = new UserEmail(email) };

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(email))
                .ReturnsAsync(user);

            // Act
            var result = await _userService.GetUserByEmailAsync(email);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(email, result.Email.Value);
        }

        [Fact]
        public async Task GetUserByEmailAsync_ShouldThrowException_WhenUserNotFound()
        {
            // Arrange
            var email = "johndoe@gmail.com";

            _userRepositoryMock.Setup(repo => repo.GetByEmailAsync(email))
                .ReturnsAsync((Domain.User)null);

            // Act & Assert
            await Assert.ThrowsAsync<InexistentObjectException>(() => _userService.GetUserByEmailAsync(email));
        }
    }
}