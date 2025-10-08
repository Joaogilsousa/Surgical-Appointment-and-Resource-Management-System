namespace lapr5_2024_25_g5.DTOs.OperationType
{
    public class CreateOperationTypeDTO
    {
        public string OperationName { get; set; }
        public List<RequiredStaffDTO> RequiredStaff { get; set; }
        public TimeSpan EstimatedDuration { get; set; }
    }
}