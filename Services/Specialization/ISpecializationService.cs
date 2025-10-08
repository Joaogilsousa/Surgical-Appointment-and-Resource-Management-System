using lapr5_2024_25_g5.DTOs.Specialization;

namespace lapr5_2024_25_g5.Services.Specialization;

public interface ISpecializationService
{
    Task<List<SpecializationDTO>> GetSpecializations();
    Task<SpecializationDTO> CreateSpecializationType(CreateSpecializationDTO specializationDto);
    Task<SpecializationDTO> UpdateOperationType(UpdateSpecializationDTO updateSpecializationDto, string id);
    Task DeleteSpecialization(string id);
}