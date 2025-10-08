namespace lapr5_2024_25_g5.DTOs.Specialization
{
    public class SpecializationDTO
    {
        public string SpecializationName { get; set; }
        public string SpecializationId { get; set; }

        public SpecializationDTO(string specializationName, string specializationId)
        {
            SpecializationName = specializationName;
            SpecializationId = specializationId;
        }
    }
}