using Domain.Shared;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.OperationType;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.Domain.Staff;
using lapr5_2024_25_g5.DTOs.OperationType;
using lapr5_2024_25_g5.Infrastructure.OperationType;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Mappers;
using lapr5_2024_25_g5.Mappers.OperationType;

namespace lapr5_2024_25_g5.Services.OperationType;

public class OperationTypeService : IOperationTypeService
{
    
    private readonly IUnitOfWork _unitOfWork;
    private readonly IOperationTypeRepository _operationTypeRepository;
    private readonly ILogger<IOperationTypeService> _logger;
    private readonly IConfiguration _config;
    private OperationTypeMapper _mapper = new OperationTypeMapper();

    public OperationTypeService(IUnitOfWork unitOfWork, IOperationTypeRepository operationTypeRepository, ILogger<IOperationTypeService> logger,
        IConfiguration config)
    {
        this._unitOfWork = unitOfWork;
        this._operationTypeRepository = operationTypeRepository;
        this._logger = logger;
        this._config = config;
    }
    
    

    public async Task<OperationTypeDTO> GetOperationTypeById(string id)
    {
        try
        {
            Domain.OperationType.OperationType operationType = await _operationTypeRepository.GetByIdAsync(new OperationTypeID(id));
            return _mapper.ToDto(operationType);
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error getting operation type by id");
            throw;
        }
    }
    
    
    public async Task<OperationTypeDTO> CreateOperationType(CreateOperationTypeDTO createOperationTypeDto)
    {
        try
        {
            // Check if an operation type with the same name already exists
            var existingOperationType = await _operationTypeRepository.GetByNameAsync(createOperationTypeDto.OperationName);
            if (existingOperationType != null)
            {
                throw new UniquArgumentException("An operation type with the same name already exists.");
            }

            // Map the DTO to the entity
            Domain.OperationType.OperationType mapped = _mapper.toEntity(createOperationTypeDto);

            // Add the new operation type to the repository
            await this._operationTypeRepository.AddAsync(mapped);

            // Mark the operation type as available for scheduling

            // Commit the changes
            await this._unitOfWork.CommitAsync();

            // Log the creation of the new operation type
            _logger.LogInformation($"Operation type '{mapped.OperationName}' created and made available for scheduling.");

            // Map the entity back to a DTO
            OperationTypeDTO mappedDto = _mapper.ToDto(mapped);

            return mappedDto;
        }
        catch (Exception e)
        {
            this._logger.LogError(e, "Error creating operation type");
            throw;
        }
    }

    public async Task<OperationTypeDTO> UpdateOperationType(UpdateOperationTypeDTO updateOperationTypeDto, string id)
    {
        var operationType = await _operationTypeRepository.GetByIdAsync(new OperationTypeID(id));

        if (operationType == null)
        {
            throw new Exception("Operation type not found");
        }

        operationType.UpdateOperationName(updateOperationTypeDto.OperationName);
        operationType.UpdateEstimatedDuration(updateOperationTypeDto.EstimatedDuration);

        var requiredStaff = updateOperationTypeDto.RequiredStaff.Select(rs => new RequiredStaff(
            (RoleType)Enum.Parse(typeof(RoleType), rs.StaffRole),
            new Domain.Staff.Specialization(rs.StaffSpecialization)
        )).ToList();

        operationType.UpdateStaff(requiredStaff);

        await _unitOfWork.CommitAsync();

        return _mapper.ToDto(operationType);
    }

    public async Task<bool> MarkOperationTypeAsInactive(string operationTypeId)
    {
        try
        {
            // Retrieve the existing operation type using the Id
            Domain.OperationType.OperationType existingOperationType = await _operationTypeRepository.GetByIdAsync(new OperationTypeID(operationTypeId));

            if (existingOperationType == null)
            {
                throw new InexistentObjectException("Operation type not found");
            }

            // Mark the operation type as inactive
            existingOperationType.MarkAsInactive();
            _operationTypeRepository.Update(existingOperationType);

            // Save the changes
            await _unitOfWork.CommitAsync();

            return true; // Successfully marked as inactive
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error marking operation type as inactive");
            throw;
        }
    }

    public async Task<List<OperationTypeDTO>> GetOperationTypes()
    {
        List<Domain.OperationType.OperationType> operationTypes = await this._operationTypeRepository.GetAllAsync();
        
        List<OperationTypeDTO> operationTypeDtos = new List<OperationTypeDTO>();
        
         foreach(Domain.OperationType.OperationType operationType in operationTypes)
          {
             OperationTypeDTO operationTypeDto = _mapper.ToDto(operationType);
              operationTypeDtos.Add(operationTypeDto);
          }
    
        return operationTypeDtos;
    }
}