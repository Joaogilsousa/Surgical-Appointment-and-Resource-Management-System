using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.DTOs.OperationType;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Staff;

namespace lapr5_2024_25_g5.Mappers.OperationType
{
    public class OperationTypeMapper : IOperationTypeMapper
    {
        public Domain.OperationType.OperationType toEntity(CreateOperationTypeDTO createDto)
        {
            var requiredStaff = createDto.RequiredStaff.Select(rs => new RequiredStaff(
                (RoleType)Enum.Parse(typeof(RoleType), rs.StaffRole.ToUpper()),
                new Domain.Staff.Specialization(rs.StaffSpecialization)
            )).ToList();

            return new Domain.OperationType.OperationType(
                createDto.OperationName,
                requiredStaff,
                createDto.EstimatedDuration
            );
        }

        public Domain.OperationType.OperationType ToEntity(OperationTypeDTO dto)
        {
            throw new NotImplementedException();
        }

        public OperationTypeDTO ToDto(Domain.OperationType.OperationType entity)
        {
            var requiredStaff = entity.RequiredStaffBySpecialization.Select(rs => new RequiredStaffDTO
            {
                StaffRole = rs.StaffRole.ToString(),
                StaffSpecialization = rs.StaffSpecialization.Area
            }).ToList();

            return new OperationTypeDTO(
                entity.OperationName,
                requiredStaff,
                entity.EstimatedDuration,
                entity.Id.AsString()
            )
            {
                IsActive = entity.IsActive
            };
        }

   
        public Domain.OperationType.OperationType ToEntity(CreateOperationTypeDTO createDto)
        {
            var requiredStaff = createDto.RequiredStaff.Select(rs => new RequiredStaff(
                (RoleType)Enum.Parse(typeof(RoleType), rs.StaffRole),
                new Domain.Staff.Specialization(rs.StaffSpecialization)
            )).ToList();

            return new Domain.OperationType.OperationType(
                createDto.OperationName,
                requiredStaff,
                createDto.EstimatedDuration
            );
        }
    }
}