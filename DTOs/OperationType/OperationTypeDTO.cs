namespace lapr5_2024_25_g5.DTOs.OperationType
{
    public class OperationTypeDTO
    {
        public string OperationName { get; set; }
        public List<RequiredStaffDTO> RequiredStaff { get; set; }
        public TimeSpan EstimatedDuration { get; set; }
        public string OperationTypeId { get; set; }
        public bool IsActive { get; set; }

        public OperationTypeDTO(string operationName, List<RequiredStaffDTO> requiredStaff, TimeSpan estimatedDuration, string operationTypeId)
        {
            OperationName = operationName;
            RequiredStaff = requiredStaff;
            EstimatedDuration = estimatedDuration;
            OperationTypeId = operationTypeId;
            IsActive = true;
        }
    }
}