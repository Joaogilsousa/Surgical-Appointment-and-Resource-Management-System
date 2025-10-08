// File: lapr5-24-25-g5/DTOs/Operation/OperationByNamesDto.cs

using lapr5_2024_25_g5.Domain.Operation;

public class OperationByNamesDto
{
    public string operationId { get; set; }
    public string patientId { get; set; }
    public string doctorId { get; set; }
    public string operationTypeId { get; set; }
    public string PatientName { get; set; }
    public string DoctorName { get; set; }
    public string OperationTypeName { get; set; }
    public string Deadline { get; set; }
    public Priority Priority { get; set; }

    public OperationByNamesDto(string operationId, string patientId, string doctorId, string operationTypeId, string patientName, string doctorName, string operationTypeName, string deadline, Priority priority)
    {
        this.operationId = operationId;
        this.patientId = patientId;
        this.doctorId = doctorId;
        this.operationTypeId = operationTypeId;
        PatientName = patientName;
        DoctorName = doctorName;
        OperationTypeName = operationTypeName;
        Deadline = deadline;
        Priority = priority;
    }
}