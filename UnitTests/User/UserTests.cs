using System;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Shared;
using Xunit;

namespace lapr5_2024_25_g5.UnitTests.User
{
    public class UserTests
    {
        [Fact]
        public void Constructor_ShouldInitializeProperties_WhenValidArguments()
        {
            // Arrange
            var name = "John Doe";
            var role = "admin";
            var email = new UserEmail("john.doe@example.com");

            // Act
            var user = new Domain.User(name, role, email);

            // Assert
            Assert.Equal(name, user.Name);
            Assert.Equal(RoleType.ADMIN, user.Role);
            Assert.Equal(email, user.Email);
        }

        [Fact]
        public void Constructor_ShouldThrowArgumentException_WhenNameIsNullOrEmpty()
        {
            // Arrange
            var role = "admin";
            var email = new UserEmail("john.doe@example.com");

            // Act & Assert
            Assert.Throws<ArgumentException>(() => new Domain.User(null, role, email));
            Assert.Throws<ArgumentException>(() => new Domain.User("", role, email));
        }

        [Fact]
        public void Constructor_ShouldThrowArgumentException_WhenRoleIsInvalid()
        {
            // Arrange
            var name = "John Doe";
            var email = new UserEmail("john.doe@example.com");

            // Act & Assert
            Assert.Throws<ArgumentException>(() => new Domain.User(name, "invalidRole", email));
        }

    }
}
        
    
        
