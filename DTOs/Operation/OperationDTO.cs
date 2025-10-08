using lapr5_2024_25_g5.Domain.Operation;

namespace lapr5_2024_25_g5.DTOs.Operation;

public class OperationDTO
{
    public string operationId { get; set; }
    public string patientId { get; set; }
    public string doctorId { get; set; }
    public string operationTypeId { get; set; }
    public string deadline { get; set; }
    public Priority priority { get; set; }

    public OperationDTO(string operationId, string patientId, string doctorId, string operationTypeId, string deadline, Priority priority)
    {
        this.operationId = operationId;
        this.patientId = patientId;
        this.doctorId = doctorId;
        this.operationTypeId = operationTypeId;
        this.deadline = deadline;
        this.priority = priority;
    }
}