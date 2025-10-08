namespace lapr5_2024_25_g5.DTOs;

public class UpdatePatientDTO
{
    public string FullName { get; set; }

    public string Phone { get; set; }
    public string Email { get; set; }
    public List <string> MedicalConditions { get; set; }
    public string EmergencyContact { get; set; }
}