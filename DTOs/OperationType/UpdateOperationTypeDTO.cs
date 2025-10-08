namespace lapr5_2024_25_g5.DTOs.OperationType
{
    public class UpdateOperationTypeDTO
    {
        public string OperationName { get; set; }
        public List<RequiredStaffDTO> RequiredStaff { get; set; }
        public TimeSpan EstimatedDuration { get; set; }

        public UpdateOperationTypeDTO(string operationName, List<RequiredStaffDTO> requiredStaff, TimeSpan estimatedDuration)
        {
            OperationName = operationName;
            RequiredStaff = requiredStaff;
            EstimatedDuration = estimatedDuration;
        }
    }
}