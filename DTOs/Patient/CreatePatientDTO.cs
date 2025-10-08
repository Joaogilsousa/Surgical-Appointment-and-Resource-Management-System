using lapr5_2024_25_g5.Domain;

namespace lapr5_2024_25_g5.DTOs;

public class CreatePatientDTO
{

    public String fullName { get;  set; }
    public String  birthDate { get;  set; }
    public String gender { get;  set; }
    public String phone { get;  set; }
    public String email { get;  set; }
    // public List<String> medicalConditions { get;  set; }
    public String emergencyContact { get;  set; }
    // public List<String> appointmentHistory { get;  set; }
}