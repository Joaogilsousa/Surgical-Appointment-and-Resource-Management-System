using lapr5_2024_25_g5.Domain.Operation;

namespace lapr5_2024_25_g5.DTOs.Operation;

public class CreateOperationDTO
{
    public string patientId { get; set; }
    public string operationTypeId { get; set; }
    public string deadline { get; set; }
    public Priority priority { get; set; }
    
}