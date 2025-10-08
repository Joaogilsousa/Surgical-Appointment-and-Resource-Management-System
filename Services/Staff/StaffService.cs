using DDDSample1.Domain.Shared;
using Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Mappers;
using lapr5_2024_25_g5.Infrastructure.Staff;
using Microsoft.Extensions.Logging;

namespace lapr5_2024_25_g5.Services
{
    public class StaffService : IStaffService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IStaffRepository _staffRepository;
        private readonly ILogger<IStaffService> _logger;
        private StaffMapper _mapper = new StaffMapper();

        public StaffService(IUnitOfWork unitOfWork, IStaffRepository staffRepository, ILogger<IStaffService> logger)
        {
            _unitOfWork = unitOfWork;
            _staffRepository = staffRepository;
            _logger = logger;
        }

        // Register a new staff member
        public async Task<StaffDTO> RegisterStaff(CreateStaffDTO dto)
        {
            try
            {
                // Map the DTO to the Staff entity
                Staff staff = _mapper.ToEntity(dto);

                // Add staff to the repository
                await _staffRepository.AddAsync(staff);

                // Commit the transaction
                await _unitOfWork.CommitAsync();

                // Map the staff entity to the StaffDTO for returning
                return _mapper.ToDto(staff);
            }
            catch (Exception e)
            {
                _logger.LogError(e, "Error registering staff member");
                throw;
            }
        }

        // Get all staff members
        public async Task<List<StaffDTO>> GetAllStaff()
        {
            // Retrieve the list of staff members from the repository
            List<Staff> staffList = await _staffRepository.GetAllAsync();

            // Convert the list of Staff entities to StaffDTOs
            return staffList.Select(staff => _mapper.ToDto(staff)).ToList();
        }



        public async Task<StaffDTO> UpdateStaffAsync(Guid id, UpdateStaffDTO dto)
        {
            try
            {
                // Retrieve the existing staff member using the Id
                Staff existingStaff = await _staffRepository.GetByIdAsync(new LicenseNumber(id.ToString()));

                if (existingStaff == null)
                {
                    throw new Exception("Staff member not found");
                }

                // Update the editable fields using the new methods
                existingStaff.UpdatePhone(dto.Phone);
                existingStaff.UpdateEmail(dto.Email); // Update email
                existingStaff.UpdateSpecialization(new string(dto.Specialization));

                // Update availability slots
                var updatedSlots = dto.AvailabilitySlots.Select(slotDto =>
                    new Slot(slotDto.StartTime, slotDto.EndTime)
                ).ToList();
                existingStaff.UpdateAvailabilitySlots(new AvailabilitySlots(updatedSlots));

                // Save the changes
                await _unitOfWork.CommitAsync();

                // Create the updated DTO with the required parameters
                StaffDTO updatedStaffDto = new StaffDTO(
                    existingStaff.FullName.fullName,
                    existingStaff.Specialization.Area,
                    existingStaff.Id.AsString(),
                    existingStaff.Email.Value,
                    existingStaff.Phone.phoneNumber,
                    existingStaff.AvailabilitySlots.Slots // Return the updated availability slots
                );

                return updatedStaffDto;
            }
            catch (Exception e)
            {
                _logger.LogError(e, "Error updating staff");
                throw;
            }
        }
        
        public async Task<List<StaffDTO>> SearchByNameAsync(string name)
        {
            try
            {
                var staffList = await _staffRepository.SearchByNameAsync(name);
                return staffList.Select(staff => _mapper.ToDto(staff)).ToList();
            }
            catch (Exception e)
            {
                _logger.LogError(e, "Error searching staff by name");
                throw;
            }
        }

        // Search by email
        public async Task<StaffDTO> SearchByEmailAsync(string email)
        {
            try
            {
                var staff = await _staffRepository.SearchByEmailAsync(email);
                if (staff == null)
                {
                    throw new Exception("No staff profile found with the provided email.");
                }
                return _mapper.ToDto(staff);
            }
            catch (Exception e)
            {
                _logger.LogError(e, "Error searching staff by email");
                throw;
            }
        }

        // Search by specialization
        public async Task<List<StaffDTO>> SearchBySpecializationAsync(string specialization)
        {
            try
            {
                var staffList = await _staffRepository.SearchBySpecializationAsync(specialization);
                return staffList.Select(staff => _mapper.ToDto(staff)).ToList();
            }
            catch (Exception e)
            {
                _logger.LogError(e, "Error searching staff by specialization");
                throw;
            }
        }
        
        
        public async Task DeleteStaffAsync(Guid id)
        {
            try
            {
                // Recupera o funcionário pelo LicenseNumber (ID)
                var staff = await _staffRepository.GetByIdAsync(new LicenseNumber(id.ToString()));

                if (staff == null)
                {
                    throw new Exception("Funcionário não encontrado");
                }

                // Remove o funcionário do repositório
                _staffRepository.Remove(staff);

                // Aplica as mudanças no banco de dados
                await _unitOfWork.CommitAsync();
            }
            catch (Exception e)
            {
                _logger.LogError(e, "Erro ao deletar o funcionário");
                throw;
            }
        }

        


    }
}

