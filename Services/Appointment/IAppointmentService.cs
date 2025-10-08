using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.DTOs.Appointment;

namespace lapr5_2024_25_g5.Services.Appointment;

public interface IAppointmentService
{
    public Task<AppointmentDTO> CreateAppointment(CreateAppointmentDTO createAppointmentDTO);

    public Task<List<StaffDTO>> GetStaffForOperation(string operationId);
}