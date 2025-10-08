using System.Globalization;
using DDDSample1.Domain.Shared;
using Domain.Shared;
using Hangfire;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.Domain.Shared;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Mappers;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Services.Notification;
using Microsoft.EntityFrameworkCore;

namespace lapr5_2024_25_g5.Services;

public class PatientService : IPatientService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly IPatientRepository _patientRepository;
    private readonly ILogger<IPatientService> _logger;
    private readonly IConfiguration _config;
    private readonly String _role = "Patient";
    private PatientMapper _mapper = new PatientMapper();
    private readonly IUserRepository _userRepository;
    private readonly IEmailService _emailService;
    private readonly IBackgroundJobClient _backgroundJobClient;
    private readonly IUserService _userService;


    public PatientService(IUnitOfWork unitOfWork, IPatientRepository patientRepository, ILogger<IPatientService> logger,
        IConfiguration config, IUserRepository userRepository, IEmailService emailService,
        IBackgroundJobClient backgroundJobClient)
    {
        this._unitOfWork = unitOfWork;
        this._patientRepository = patientRepository;
        this._logger = logger;
        this._config = config;
        this._userRepository = userRepository;
        this._emailService = emailService;
        this._backgroundJobClient = backgroundJobClient;
    }

    public async Task<PatientDTO> RegisterPatient(CreatePatientDTO dto)
    {
        try
        {
            Patient mapped = _mapper.toEntity(dto);


            await this._patientRepository.AddAsync(mapped);

            PatientDTO mappedDto = _mapper.ToDto(mapped);

            await this._unitOfWork.CommitAsync();

            return mappedDto;
        }
        catch (Exception e)
        {
            this._logger.LogError(e, "Error registering patient");
            throw;
        }
    }

    public async Task<List<PatientDTO>> GetPatients()
    {
        // Get the list of patients from the repository asynchronously
        List<Patient> patients = await _patientRepository.GetAllAsync();

        List<PatientDTO> patientDTOs = new List<PatientDTO>();
        foreach (Patient p in patients)
        {
            PatientDTO patientDTO = _mapper.ToDto(p);
            patientDTOs.Add(patientDTO);
        }

        return patientDTOs;
    }

    public async Task<PatientDTO> GetPatientByEmailAsync(string email)
    {
        try
        {
            // Retrieve the patient using the email
            Patient patient = await _patientRepository.GetByEmailAsync(email);

            if (patient == null)
            {
                _logger.LogWarning($"Patient with email {email} not found.");
                return null;
            }

            // Map the patient to a DTO
            PatientDTO patientDto = _mapper.ToDto(patient);

            return patientDto;
        }
        catch (Exception e)
        {
            _logger.LogError(e, $"Error getting patient by email {email}");
            throw;
        }
    }

    public async Task<PatientDTO> UpdatePatientAsync(Guid id, UpdatePatientDTO dto)
    {
        try
        {
            // Retrieve the existing patient using the Id
            Patient existingPatient = await _patientRepository.GetByIdAsync(new MedicalRecordNumber(id));

            if (string.IsNullOrWhiteSpace(dto.FullName))
            {
                throw new ArgumentException("Full name cannot be empty or whitespace.");
            }

            var emailTo = existingPatient.email.Value;

            // Track changes
            bool fullNameChanged = existingPatient.fullName.fullName != dto.FullName;
            bool emailChanged = existingPatient.email.Value != dto.Email;
            bool phoneChanged = existingPatient.phone.phoneNumber != dto.Phone;
            bool emergencyContactChanged = existingPatient.emergencyContact.emergencyContact != dto.EmergencyContact;
            bool medicalConditionsChanged =
                !existingPatient.medicalConditions.medicalConditions.Equals(dto.MedicalConditions);

            // Log changes
            if (fullNameChanged)
            {
                _logger.LogInformation($"Full name changed from {existingPatient.fullName.fullName} to {dto.FullName}");
            }

            if (emailChanged)
            {
                _logger.LogInformation($"Email changed from {existingPatient.email.Value} to {dto.Email}");
            }

            if (phoneChanged)
            {
                _logger.LogInformation($"Phone changed from {existingPatient.phone.phoneNumber} to {dto.Phone}");
            }

            if (emergencyContactChanged)
            {
                _logger.LogInformation(
                    $"Emergency contact changed from {existingPatient.emergencyContact.emergencyContact} to {dto.EmergencyContact}");
            }

            if (medicalConditionsChanged)
            {
                _logger.LogInformation(
                    $"Medical conditions changed from {string.Join(", ", existingPatient.medicalConditions.medicalConditions)} to {string.Join(", ", dto.MedicalConditions)}");
            }

            // Update the editable fields using the new methods
            existingPatient.UpdateFullName(dto.FullName);
            existingPatient.UpdatePhone(dto.Phone);
            existingPatient.UpdateEmail(dto.Email); // Update email
            existingPatient.UpdateMedicalConditions(dto.MedicalConditions);
            existingPatient.UpdateEmergencyContact(dto.EmergencyContact);

            // Save the changes
            await _unitOfWork.CommitAsync();

            // Update the user if email or name changed
            var user = await _userRepository.GetByEmailAsync(emailTo);
            if (user != null)
            {
                if (emailChanged)
                {
                    user.Email = new UserEmail(dto.Email);
                }

                if (fullNameChanged)
                {
                    user.Name = dto.FullName;
                }

                await _unitOfWork.CommitAsync();
            }

            // Send email notifications
            if (emergencyContactChanged)
            {
                await _emailService.SendEmailAsync(emailTo, $@"
            <html>
            <body>
                <p>Dear {existingPatient.fullName.fullName},</p>
                <p>Your emergency contact has been successfully changed to {dto.EmergencyContact}.</p>
                <p>If you did not request this change, please contact our support team immediately.</p>
                <p>Best regards,</p>
                <p>Hospital Lapr5 G5 Team</p>
            </body>
            </html>", "Emergency Contact Change Notification");
            }

            if (phoneChanged)
            {
                await _emailService.SendEmailAsync(emailTo, $@"
<html>
<body>
    <p>Dear {existingPatient.fullName.fullName},</p>
  <p>Your phone number has been successfully changed to {dto.Phone}.</p>
<p>If you did not request this change, please contact our support team immediately.</p>
<p>Best regards,</p>
<p>Hospital Lapr5 G5 Team</p>
</body>
</html>", "Phone Change Notification");
            }

            if (emailChanged)
            {
                await _emailService.SendEmailAsync(emailTo, $@"
<html>
<body>
    <p>Dear {existingPatient.fullName.fullName},</p>
  <p>Your email has been successfully changed to {dto.Email}.</p>
<p>If you did not request this change, please contact our support team immediately.</p>
<p>Best regards,</p>
<p>Hospital Lapr5 G5 Team</p>
</body>
</html>", "Email Change Notification");
            }

            // Create the updated DTO with the required parameters in the correct order
            PatientDTO updatedPatientDto = new PatientDTO(
                existingPatient.fullName.fullName,
                existingPatient.birthDate.birthDate.ToString("yyyy-MM-dd"),
                existingPatient.gender.gender,
                existingPatient.Id.AsString(),
                existingPatient.phone.phoneNumber,
                existingPatient.email.Value,
                existingPatient.medicalConditions.medicalConditions,
                existingPatient.emergencyContact.emergencyContact,
                existingPatient.appointmentHistory.appointments
            );

            return updatedPatientDto;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error updating patient");
            throw;
        }
    }
    

    public async Task<PatientDTO> UpdatePatientHimselfAsync(String email, UpdatePatientDTO dto)
    {
        try
        {
            Patient existingPatient = await _patientRepository.GetByEmailAsync(email);

            if (existingPatient == null)
            {
                throw new Exception("Patient not found");
            }

            var emailTo = existingPatient.email.Value;

            bool emailChanged = existingPatient.email.Value != dto.Email;

            existingPatient.UpdateFullName(dto.FullName);
            existingPatient.UpdatePhone(dto.Phone);
            existingPatient.UpdateEmail(dto.Email); // Update email
            existingPatient.UpdateMedicalConditions(dto.MedicalConditions);
            existingPatient.UpdateEmergencyContact(dto.EmergencyContact);

            await _unitOfWork.CommitAsync();

            if (emailChanged)
            {
                var user = await _userRepository.GetByEmailAsync(emailTo);
                if (user != null)
                {
                    user.Email = new UserEmail(dto.Email);
                    await _unitOfWork.CommitAsync();
                }

                Task.Run(async () =>
                {
                    await _emailService.SendEmailAsync(emailTo, $"Your email has been changed to {dto.Email}",
                        "Email Change Notification");
                });
            }

            PatientDTO updatedPatientDto = new PatientDTO(
                existingPatient.fullName.fullName,
                existingPatient.birthDate.birthDate.ToString("yyyy-MM-dd"),
                existingPatient.gender.gender,
                existingPatient.Id.AsString(),
                existingPatient.phone.phoneNumber,
                existingPatient.email.Value,
                existingPatient.medicalConditions.medicalConditions,
                existingPatient.emergencyContact.emergencyContact,
                existingPatient.appointmentHistory.appointments
            );

            return updatedPatientDto;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error updating patient");
            throw;
        }
    }

    public async Task<bool> DeletePatientByEmailAsync(string email)
    {
        try
        {
            // Find the patient by email
            var patient = await _patientRepository.GetByEmailAsync(email);
            if (patient == null)
            {
                _logger.LogWarning($"Patient with email {email} not found.");
                return false;
            }

      
            patient.deactivatePatient();

            _backgroundJobClient.Schedule(() => patient.ClearSensitiveInformation(),
                TimeSpan.FromDays(1825)); // Adjust the time frame as needed

            await _unitOfWork.CommitAsync();

            // Log the deletion for audit and GDPR compliance
            _logger.LogInformation($"Patient with email {email} scheduled for deletion.");

            return true;
        }
        catch (Exception e)
        {
            _logger.LogError(e, $"Error deleting patient with email {email}");
            throw;
        }
    }
    
    
    
    public async Task RemovePatientData(MedicalRecordNumber patientId)
    {
        var patient = await _patientRepository.GetByIdAsync(patientId);
        if (patient != null)
        {
            _patientRepository.Remove(patient);
            await _unitOfWork.CommitAsync();
        }
    }

    private bool ConfirmDeletion()
    {
        // This method should prompt the admin to confirm the deletion.
        // For simplicity, we'll assume the admin confirms the deletion.
        // In a real application, this would involve a UI prompt.
        return true;
    }

    public async Task<List<PatientDTO>> SearchByNameAsync(string name)
    {
        try
        {
            var patientList = await _patientRepository.SearchByNameAsync(name);
            return patientList.Select(patient => _mapper.ToDto(patient)).ToList();
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error searching patient by name");
            throw;
        }
    }

    public async Task<PatientDTO> GetPatientByMedicalRecordNumberAsync(string medicalRecordNumber)
    {
        try
        {
            var patient =
                await _patientRepository.GetByMedicalRecordNumberAsync(new MedicalRecordNumber(medicalRecordNumber));
            if (patient == null)
            {
                throw new Exception("No patient found with the provided medical record number.");
            }

            return _mapper.ToDto(patient);
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error getting patient by medical record number");
            throw;
        }
    }


    public async Task<List<PatientDTO>> SearchByBirthDateAsync(string birthDate)
    {
        try
        {
            _logger.LogInformation($@"Parsing birth date: {birthDate}");
            var birthDateParsed = DateTime.ParseExact(birthDate, "dd/MM/yyyy", CultureInfo.InvariantCulture);
            _logger.LogInformation($@"Parsed birth date: {birthDateParsed}");
            var patientList = await _patientRepository.GetByDateOfBirthAsync(birthDateParsed);
            _logger.LogInformation($@"Retrieved {patientList.Count} patients with birth date {birthDateParsed}");
            return patientList.Select(patient => _mapper.ToDto(patient)).ToList();
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error searching patient by birth date");
            throw;
        }
    }

    public async Task<List<PatientDTO>> SearchPatients(string name, string medicalRecordNumber, string birthDate)
    {
        try
        {
            IQueryable<Domain.Patient.Patient> query = _patientRepository.GetAll();

            if (!string.IsNullOrEmpty(name))
            {
                var patientsByName = await _patientRepository.SearchByNameAsync(name);
                var patientIds = patientsByName.Select(p => p.Id).ToList();
                query = query.Where(o => patientIds.Contains(o.Id));
            }

            if (!string.IsNullOrEmpty(medicalRecordNumber))
            {
                query = query.Where(p => p.Id.AsString().Contains(medicalRecordNumber));
            }

            if (!string.IsNullOrEmpty(birthDate))
            {
                var birthDateParsed = DateTime.ParseExact(birthDate, "dd/MM/yyyy", CultureInfo.InvariantCulture);
                query = query.Where(p => p.birthDate.birthDate.Equals(birthDateParsed));
            }

            var patients = await query.ToListAsync();
            var patientDTOs = patients.Select(p => _mapper.ToDto(p)).ToList();

            return patientDTOs;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error searching patients");
            throw;
        }
    }
}