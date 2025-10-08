using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs.Operation;

namespace lapr5_2024_25_g5.Mappers.Operation;

public class OperationMapper : IOperationMapper
{
    private IOperationMapper _operationMapperImplementation;

    public Domain.Operation.Operation ToEntity(OperationDTO dto)
    {
        return new Domain.Operation.Operation(new MedicalRecordNumber(dto.patientId), new LicenseNumber(dto.doctorId),
            new OperationTypeID(dto.operationTypeId), new Deadline(DateOnly.Parse(dto.deadline)), dto.priority,
            new OperationID(dto.operationId));
    }

    public OperationDTO ToDto(Domain.Operation.Operation entity)
    {
        return new OperationDTO(entity.Id.AsString(), entity.PatientID.AsString(), entity.DoctorId.AsString(),
            entity.OperationTypeID.AsString(), entity.Deadline.deadline.ToString(), entity.Priority);
    }

    public Domain.Operation.Operation toEntity(CreateOperationDTO createDto)
    {
        throw new NotImplementedException();
    }

    
  // File: lapr5-24-25-g5/DTOs/Operation/OperationByNamesDto.cs

  public OperationByNamesDto ToByNamesDto(Domain.Operation.Operation entity, string patientName, string doctorName, string operationTypeName)
  {
      return new OperationByNamesDto(
          entity.Id.AsString(),
          entity.PatientID.AsString(),
          entity.DoctorId.AsString(),
          entity.OperationTypeID.AsString(),
          patientName,
          doctorName,
          operationTypeName,
          entity.Deadline.deadline.ToString(),
          entity.Priority
      );
  }

    public Domain.Operation.Operation toEntity(CreateOperationDTO createDto, string doctorId)
    {
        return new Domain.Operation.Operation(new MedicalRecordNumber(createDto.patientId),
            new LicenseNumber(doctorId), new OperationTypeID(createDto.operationTypeId),new Deadline(DateOnly.Parse(createDto.deadline)), createDto.priority);
    }
}