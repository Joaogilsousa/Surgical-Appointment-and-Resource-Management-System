using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.DTOs.OperationType;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs.Specialization;

namespace lapr5_2024_25_g5.Mappers.Specialization
{
    public class SpecializationMapper : ISpecializationMapper
    {
        public Domain.Specialization.Specialization toEntity(CreateSpecializationDTO createDto)
        {

            return new Domain.Specialization.Specialization(
                createDto.SpecializationName
            );
        }

        public Domain.Specialization.Specialization ToEntity(SpecializationDTO dto)
        {
            throw new NotImplementedException();
        }

        public SpecializationDTO ToDto(Domain.Specialization.Specialization entity)
        {

            return new SpecializationDTO(
                entity.SpecializationName,
                entity.Id.AsString()
            );
        }

   
        public Domain.Specialization.Specialization ToEntity(CreateSpecializationDTO createDto)
        {

            return new Domain.Specialization.Specialization(
                createDto.SpecializationName
            );
        }
    }
}