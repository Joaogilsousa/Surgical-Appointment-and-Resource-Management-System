using Domain.Shared;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Operation;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.DTOs.Operation;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.Operation;
using lapr5_2024_25_g5.Infrastructure.OperationType;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Infrastructure.Staff;
using lapr5_2024_25_g5.Mappers.Operation;
using Microsoft.EntityFrameworkCore;

namespace lapr5_2024_25_g5.Services.Operation;

public class OperationService : IOperationService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IOperationRepository _operationRepository;
    private readonly IOperationTypeRepository _operationTypeRepository;
    private readonly ILogger<IOperationService> _logger;
    private readonly IConfiguration _config;
    private OperationMapper _mapper = new OperationMapper();
    private readonly IStaffRepository _staffRepository;
    private readonly IPatientRepository _patientRepository;


    public OperationService(IUnitOfWork unitOfWork, IOperationRepository operationRepository, ILogger<IOperationService> logger,
        IConfiguration config, IStaffRepository staffRepository, IOperationTypeRepository operationTypeRepository, IPatientRepository patientRepository)
    {
        this._unitOfWork = unitOfWork;
        this._operationRepository = operationRepository;
        this._logger = logger;
        this._config = config;
        this._staffRepository = staffRepository;
        this._operationTypeRepository = operationTypeRepository;
        this._patientRepository = patientRepository;

    }
    
    public async Task<OperationDTO> getOperationById(Guid id)
    {
        try
        {
            Domain.Operation.Operation operation = await _operationRepository.GetByIdAsync(new OperationID(id));
            return _mapper.ToDto(operation);
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error getting operation by id");
            throw;
        }
    }

    public async Task<OperationDTO> RegisterOperation(CreateOperationDTO dto, string email)
    {
        try
        {
            var doctor = await _staffRepository.SearchByEmailAsync(email);
            var operationType = await _operationTypeRepository.GetByIdAsync(new OperationTypeID(dto.operationTypeId));
            
            // Check if any required staff matches the role DOCTOR and the specialization of the doctor
            var requiredDoctor = operationType.RequiredStaffBySpecialization
                .FirstOrDefault(rs => rs.StaffRole == RoleType.DOCTOR && rs.StaffSpecialization.Area.Equals(doctor.Specialization.Area));

            if (requiredDoctor == null)
            {
                throw new ArgumentException("No matching doctor role and specialization found in the required staff for the operation type.");
            }

            Domain.Operation.Operation mapped = _mapper.toEntity(dto, doctor.Id.AsString());
            await this._operationRepository.AddAsync(mapped);

            OperationDTO mappedDto = _mapper.ToDto(mapped);
            await this._unitOfWork.CommitAsync();
            

            await this._unitOfWork.CommitAsync();

            return mappedDto;
        }
        catch (Exception e)
        {
            this._logger.LogError(e, "Error registering operation");
            throw;
        }
    }
  

    public async Task DeleteOperation(Guid operationId)
    {
        try
        {
            Domain.Operation.Operation operation = await _operationRepository.GetByIdAsync(new OperationID(operationId));

            if (operation == null)
            {
                _logger.LogWarning($"Operation with id {operationId} not found.");
                return;
            }
            
            _operationRepository.Remove(operation);
            
            await _unitOfWork.CommitAsync();

            return;
            
        }catch (Exception e)
        {
            this._logger.LogError(e, "Error deleting operation");
            throw;
        }
    }
  
    public async Task<List<OperationByNamesDto>> GetOperations()
    {
        try
        {
            List<Domain.Operation.Operation> operations = await _operationRepository.GetAllAsync();
            List<OperationByNamesDto> dtos = new List<OperationByNamesDto>();

            foreach (var operation in operations)
            {
                var patient = await _patientRepository.GetByIdAsync(operation.PatientID);
                var doctor = await _staffRepository.GetByIdAsync(operation.DoctorId);
                var operationType = await _operationTypeRepository.GetByIdAsync(operation.OperationTypeID);

                dtos.Add(_mapper.ToByNamesDto(operation, patient.fullName.fullName, doctor.FullName.fullName, operationType.OperationName));
            }

            return dtos;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error getting operations");
            throw;
        }
    }
    
    

    public async Task<List<OperationByNamesDto>> SearchOperations(string patientName, string operationTypeName, Priority? priority, bool? isActive)
    {
        try
        {
            IQueryable<Domain.Operation.Operation> query = _operationRepository.GetAll();

            if (!string.IsNullOrEmpty(patientName))
            {
                var patients = await _patientRepository.SearchByNameAsync(patientName);
                var patientIds = patients.Select(p => p.Id).ToList();
                query = query.Where(o => patientIds.Contains(o.PatientID));
            }

            if (!string.IsNullOrEmpty(operationTypeName))
            {
                var operationType = await _operationTypeRepository.GetByNameAsync(operationTypeName);
                if (operationType != null)
                {
                    query = query.Where(o => o.OperationTypeID == operationType.Id);
                }
                else
                {
                    return new List<OperationByNamesDto>();
                }
            }

            if (priority.HasValue)
            {
                query = query.Where(o => o.Priority == priority.Value);
            }

            if (isActive.HasValue)
            {
                var operationTypeIds = query.Select(o => o.OperationTypeID).Distinct().ToList();
                var allOperationTypes = await _operationTypeRepository.GetAllAsync();
                var activeOperationTypeIds = allOperationTypes
                    .Where(ot => operationTypeIds.Contains(ot.Id) && ot.IsActive == isActive.Value)
                    .Select(ot => ot.Id)
                    .ToList();
                query = query.Where(o => activeOperationTypeIds.Contains(o.OperationTypeID));
            }

            var operations = await query.ToListAsync();
            var dtos = new List<OperationByNamesDto>();

        
            foreach (var operation in operations)
            {
                var patient = await _patientRepository.GetByIdAsync(operation.PatientID);
                var doctor = await _staffRepository.GetByIdAsync(operation.DoctorId);
                var operationType = await _operationTypeRepository.GetByIdAsync(operation.OperationTypeID);

                if (operation == null)
                {
                    Console.WriteLine("Operation is null");
                }
                else
                {
                    if (operation.PatientID == null) Console.WriteLine("PatientID is null");
                    if (operation.DoctorId == null) Console.WriteLine("DoctorId is null");
                    if (operation.OperationTypeID == null) Console.WriteLine("OperationTypeID is null");
                    if (operation.Deadline == null) Console.WriteLine("Deadline is null");
                    if (operation.Priority == null) Console.WriteLine("Priority is null");
                }

                dtos.Add(_mapper.ToByNamesDto(operation, patient?.fullName?.fullName, doctor?.FullName?.fullName, operationType?.OperationName));
            }


            return dtos;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error searching operations");
            throw;
        }
    }
    
    
    public async Task<OperationDTO> UpdateOperation(Guid id, UpdateOperationDTO dto)
    {
        try
        {
            List<Domain.Operation.Operation> operations = await _operationRepository.GetAllAsync();
            Domain.Operation.Operation operation = operations.FirstOrDefault(o => o.Id.Equals(new OperationID(id)));
            if (operation == null)
            {
                _logger.LogWarning($"Operation with id {id} not found.");
                return null;
            }

            operation.UpdateOperation(dto.deadline, dto.priority);
            await _unitOfWork.CommitAsync();
            return _mapper.ToDto(operation);
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error updating operation");
            throw;
        }
    }
}