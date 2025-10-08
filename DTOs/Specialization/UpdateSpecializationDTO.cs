namespace lapr5_2024_25_g5.DTOs.Specialization
{
    public class UpdateSpecializationDTO
    {
        public string SpecializationName { get; set; }
        
        public UpdateSpecializationDTO(string specializationName)
        {
            SpecializationName = specializationName;

        }
    }
}