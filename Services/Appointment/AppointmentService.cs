using DDDSample1.Domain.Shared;
using Domain.Shared;
using Hangfire;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.DTOs.Appointment;
using lapr5_2024_25_g5.Infrastructure.Appointment;
using lapr5_2024_25_g5.Infrastructure.Operation;
using lapr5_2024_25_g5.Infrastructure.OperationType;
using lapr5_2024_25_g5.Infrastructure.Room;
using lapr5_2024_25_g5.Infrastructure.Staff;
using lapr5_2024_25_g5.Mappers;
using lapr5_2024_25_g5.Mappers.Appointment;
using lapr5_2024_25_g5.Mappers.OperationType;
using lapr5_2024_25_g5.Services.OperationType;
using Microsoft.VisualBasic;

namespace lapr5_2024_25_g5.Services.Appointment;

public class AppointmentService: IAppointmentService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IAppointmentRepository _appointmentRepository;
    private readonly IOperationRepository _operationRepository;
    private readonly IOperationTypeRepository _operationTypeRepository;
    private readonly IStaffRepository _staffRepository;
    private readonly IRoomRepository _roomRepository;
    private readonly ILogger<IAppointmentService> _logger;
    private readonly IBackgroundJobClient _backgroundJobClient;
    private readonly IConfiguration _config;
    private AppointmentMapper _mapper = new AppointmentMapper();
    private StaffMapper _staffMapper = new StaffMapper();
    
    public AppointmentService(IUnitOfWork unitOfWork, IAppointmentRepository appointmentRepository, IOperationRepository operationRepository, IOperationTypeRepository operationTypeRepository, IStaffRepository staffRepository, ILogger<IAppointmentService> logger, IConfiguration config, IRoomRepository roomRepository, IBackgroundJobClient backgroundJobClient )
    {
        this._unitOfWork = unitOfWork;
        this._appointmentRepository = appointmentRepository;
        this._operationRepository = operationRepository;
        this._operationTypeRepository = operationTypeRepository;
        this._staffRepository = staffRepository; 
        this._roomRepository = roomRepository;
        this._logger = logger;
        this._config = config;
        this._backgroundJobClient = backgroundJobClient;
    }
    
    
    public async Task<AppointmentDTO> CreateAppointment(CreateAppointmentDTO createAppointmentDTO)
    {
        // Fetch the operation by ID
        var operation = await _operationRepository.GetByIdAsync(new OperationID(createAppointmentDTO.OperationID));
        if (operation == null)
        {
            throw new Exception("Operation not found");
        }

        // Convert operating team emails to UserEmail objects
        var operatingTeam = createAppointmentDTO.OperatingTeam.Select(email => new UserEmail(email)).ToList();

        // Create the appointment
        var appointment = new Domain.Appointment.Appointment(new OperationID(createAppointmentDTO.OperationID), createAppointmentDTO.RoomID, createAppointmentDTO.DateTime, operatingTeam);

        // Save the appointment to the repository
        await _appointmentRepository.AddAsync(appointment);
        _logger.LogInformation("Appointment created: {Appointment}", appointment);
        
     var room =await _roomRepository.getByIdAsync(new RoomID(int.Parse(createAppointmentDTO.RoomID)));
     var operationType= await _operationTypeRepository.GetByIdAsync(operation.OperationTypeID);
     var appointmentSlot = new Slot(createAppointmentDTO.DateTime, createAppointmentDTO.DateTime + operationType.EstimatedDuration);
        room.AddEventSlot(appointmentSlot);
        _roomRepository.Update(room);
        _logger.LogInformation("Room slot added: {Slot}", appointmentSlot);
     await _unitOfWork.CommitAsync();
     
     _backgroundJobClient.Schedule<RoomService>(x => x.SetRoomOccupied(int.Parse(createAppointmentDTO.RoomID)), createAppointmentDTO.DateTime);
     _backgroundJobClient.Schedule<RoomService>(x => x.SetRoomAvailable(int.Parse(createAppointmentDTO.RoomID)), createAppointmentDTO.DateTime + operationType.EstimatedDuration);
     await _unitOfWork.CommitAsync();
     // Map the appointment to AppointmentDTO
        var appointmentDTO = new AppointmentDTO
        {
            AppointmentID = appointment.Id.ToString(),
            OperationID = appointment.OperationID.ToString(),
            RoomID = appointment.RoomID,
            DateTime = appointment.DateTime,
            Status = appointment.Status,
            OperatingTeam = createAppointmentDTO.OperatingTeam
        };

        return appointmentDTO;
    }    
    
    
    
    
   public async Task<List<StaffDTO>> GetStaffForOperation(string operationId)
{
    _logger.LogInformation("Starting GetStaffForOperation for operation ID: {OperationId}", operationId);
    try
    {
        // Fetch the operation by ID
        var operation = await _operationRepository.GetByIdAsync(new OperationID(operationId));
        if (operation == null)
        {
            _logger.LogWarning("Operation not found for ID: {OperationId}", operationId);
            throw new Exception("Operation not found");
        }
        _logger.LogInformation("Operation found: {Operation}", operation);

        // Fetch the operation type
        var operationType = await _operationTypeRepository.GetByIdAsync(operation.OperationTypeID);
        if (operationType == null)
        {
            _logger.LogWarning("Operation type not found for ID: {OperationTypeId}", operation.OperationTypeID);
            throw new Exception("Operation type not found");
        }
        _logger.LogInformation("Operation type found: {OperationType}", operationType);

        // Fetch all staff members
        var allStaff = await _staffRepository.GetAllAsync();
        _logger.LogInformation("Total staff members fetched: {StaffCount}", allStaff.Count);
        var processedSpecializations = new HashSet<string>();

        // Find matching staff members
        var matchingStaff = new List<Staff>();
        foreach (var requiredStaff in operationType.RequiredStaffBySpecialization)
        {
            if (processedSpecializations.Add(requiredStaff.StaffSpecialization.Area))
            {
                var staffMembers = allStaff.Where(staff =>
                    staff.Specialization.Area.Equals(requiredStaff.StaffSpecialization.Area)).ToList();
                matchingStaff.AddRange(staffMembers);
            }
        }

        // Map matching staff members to StaffDTO
        var matchingStaffDTOs = matchingStaff.Select(staff => _staffMapper.ToDto(staff)).ToList();
        
        
        _logger.LogInformation("Matching staff dto 1: {StaffDTO}", matchingStaffDTOs[0]);
        
        _logger.LogInformation("Total matching staff DTOs: {StaffDTOCount}", matchingStaffDTOs.Count);
        return matchingStaffDTOs;
    }
    catch (Exception ex)
    {
        _logger.LogError(ex, "Error fetching staff for operation ID: {OperationId}", operationId);
        throw;
    }
}
}