using DDDSample1.Domain.Shared;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Mappers;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Configuration;
using System;
using System.Threading.Tasks;
using Domain.Shared;
using Hangfire;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Infrastructure.Staff;
using lapr5_2024_25_g5.Services.Notification;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace lapr5_2024_25_g5.Services
{
    public class UserService : IUserService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IUserRepository _userRepository;
        private readonly IStaffRepository _staffRepository;
        private readonly IPatientRepository _patientRepository;
        private readonly ILogger<IUserService> _logger;
        private readonly IConfiguration _config;
        private readonly string _role = "User";
        private UserMapper mapper = new UserMapper();
        private readonly IBackgroundJobClient _backgroundJobClient;


        public UserService(IUnitOfWork unitOfWork, IUserRepository userRepository, IPatientRepository patientRepository,
            IStaffRepository staffRepository, ILogger<IUserService> logger, IConfiguration config)
        {
            this._unitOfWork = unitOfWork;
            this._userRepository = userRepository;
            this._staffRepository = staffRepository;
            this._patientRepository = patientRepository;
            this._logger = logger;
            this._config = config;
        }

        public async Task<UserDTO> RegisterPatientUser(CreatePatientUserDto dto)
        {
            try
            {
                // Verify if the role is "patient"

                // Check if a patient with the same email exists
                var existingPatient = await _patientRepository.GetByEmailAsync(dto.Email);
                if (existingPatient == null)
                {
                    throw new InexistentObjectException("No patient profile found with the provided email.");
                }

                // Check if a user with the same email already exists
                var existingUser = await _userRepository.GetByEmailAsync(dto.Email);
                if (existingUser != null)
                {
                    throw new UniquArgumentException("A user with the provided email already exists.");
                }

                // Create the user
                User mapped = mapper.toEntity(dto);
                await this._userRepository.AddAsync(mapped);

                UserDTO mappedDto = mapper.ToDto(mapped);
                await this._unitOfWork.CommitAsync();


                return mappedDto;
            }
            catch (Exception e)
            {
                this._logger.LogError(e.Message);
                throw; // Re-throw the exception to ensure it's not silently swallowed
            }
        }


        public async Task<UserDTO> RegisterBackOfficeUser(CreateUserDTO dto)
        {
            try
            {
                // Validate role
                var validRoles = new List<string> { "nurse", "doctor", "technician", "admin" };
                if (!validRoles.Contains(dto.Role.ToLower()))
                {
                    throw new ArgumentException(
                        "Invalid role. Role must be either 'nurse', 'doctor', 'technician', or 'admin'.");
                }

                // Check if a user with the same email exists
                var existingUser = await _userRepository.GetByEmailAsync(dto.Email);
                if (existingUser != null)
                {
                    throw new UniquArgumentException("A user with the provided email already exists.");
                }

                // If the role is not admin, check if a staff profile with the same email exists
                if (dto.Role.ToLower() != "admin")
                {
                    var existingStaff = await _staffRepository.SearchByEmailAsync(dto.Email);
                    if (existingStaff == null)
                    {
                        throw new InexistentObjectException("No staff profile found with the provided email.");
                    }
                }

                // Create the user
                User mapped = mapper.toEntity(dto);
                await this._userRepository.AddAsync(mapped);

                UserDTO mappedDto = mapper.ToDto(mapped);
                await this._unitOfWork.CommitAsync();

                // Send confirmation email in a separate thread
                Task.Run(async () =>
                {
                    var emailService = new EmailService();
                    string subject = "Account Creation Confirmation";
                    string body = $@"
                <html>
                <body>
                    <p>Dear {dto.Name},</p>
                    <p>We are pleased to inform you that your account has been successfully created.</p>
                    <p>If you have any questions or need further assistance, please do not hesitate to contact our support team.</p>
                    <p>Best regards,</p>
                    <p>Hospital Lapr5 G5 Team</p>
                </body>
                </html>";
                    var emailResult = await emailService.SendEmailAsync(dto.Email, body, subject);
                    this._logger.LogInformation(emailResult);
                });

                return mappedDto;
            }
            catch (Exception e)
            {
                this._logger.LogError(e.Message);
                throw; // Re-throw the exception to ensure it's not silently swallowed
            }
        }

        public async Task<bool> DeleteUserByEmailAsync(string email)
        {
            try
            {
                // Check if a user with the provided email exists
                var existingUser = await _userRepository.GetByEmailAsync(email);
                if (existingUser == null)
                {
                    _logger.LogWarning($"User with email {email} not found.");
                    return false;
                }

                // Clear sensitive information
                existingUser.ClearSensitiveInformation();
        
                // Schedule a task to permanently delete the user data after a predefined time frame
                _backgroundJobClient.Schedule(() => RemoveUserData(existingUser.Id),
                    TimeSpan.FromDays(30)); // Adjust the time frame as needed
        
                await _unitOfWork.CommitAsync();

                // Log the deletion for audit and GDPR compliance
                _logger.LogInformation($"User with email {email} scheduled for deletion.");
        
                return true;
            }
            catch (Exception e)
            {
                _logger.LogError(e, $"Error deleting user with email {email}");
                throw;
            }
        }
        
        public async Task RemoveUserData(UserID userId)
        {
            try
            {
                // Retrieve the user by ID
                var existingUser = await _userRepository.GetByIdAsync(userId);
                if (existingUser == null)
                {
                    _logger.LogWarning($"User with ID {userId} not found.");
                    return;
                }
        
                // Delete the user
                _userRepository.Remove(existingUser);
                await _unitOfWork.CommitAsync();
        
                _logger.LogInformation($"User with ID {userId} permanently deleted.");
            }
            catch (Exception e)
            {
                _logger.LogError(e, $"Error deleting user with ID {userId}");
                throw;
            }
        }

        public async Task<User> GetUserByEmailAsync(string email)
        {
            try
            {
                // Check if a user with the provided email exists
                var existingUser = await _userRepository.GetByEmailAsync(email);
                if (existingUser == null)
                {
                    throw new InexistentObjectException("No user found with the provided email.");
                }

                return existingUser;
            }
            catch (Exception e)
            {
                this._logger.LogError(e.Message);
                throw; // Re-throw the exception to ensure it's not silently swallowed
            }
        }

        public async Task<bool> UserExistsByEmailAsync(string email)
        {
            // Check if a user with the provided email exists
            var existingUser = await _userRepository.GetByEmailAsync(email);
            if (existingUser == null)
            {
                _logger.LogInformation($"User with email {email} does not exist.");
                return false;
            }

            _logger.LogInformation($"User with email {email} exists.");
            return true;
        }
    }
}