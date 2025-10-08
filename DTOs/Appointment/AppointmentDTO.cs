namespace lapr5_2024_25_g5.DTOs.Appointment;

public class AppointmentDTO
{
    public string AppointmentID { get; set; }
    public string OperationID { get; set; }
    public string RoomID { get; set; }
    public DateTime DateTime { get; set; }
    public string Status { get; set; }
    public List<string> OperatingTeam { get; set; }
}