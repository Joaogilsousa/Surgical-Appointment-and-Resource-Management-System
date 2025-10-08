using System.Security.Claims;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Domain.Patient;
using lapr5_2024_25_g5.DTOs;
using lapr5_2024_25_g5.Services;
using lapr5_2024_25_g5.Services.Notification;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace lapr5_2024_25_g5.Controllers
{
    [Route("api/patients")]
    [ApiController]
    public class PatientController : ControllerBase
    {
        private readonly IPatientService _patientService;
        private readonly IUserService _userService;
        private readonly IEmailService _emailService;

        public PatientController(IPatientService patientService, IUserService userService, IEmailService emailService)
        {
            _patientService = patientService;
            _userService = userService;
            _emailService = emailService;
        }
   

        // [Authorize(Roles = "ADMIN")]
        [HttpPost("create")]
        public async Task<IActionResult> RegisterPatient([FromBody] CreatePatientDTO dto)
        {
            try
            {
                var patient = await _patientService.RegisterPatient(dto);
                return Ok(patient);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message+ e.StackTrace);
            }
        }

        [Authorize(Roles = "ADMIN,DOCTOR")]
        [HttpGet]
        public async Task<IActionResult> GetPatients()
        {
            try
            {
                var patients = await _patientService.GetPatients();
                return Ok(patients);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }


        [HttpGet("{email}")]
        public async Task<IActionResult> GetPatientByEmailAsync(string email)
        {
            try
            {
                var patient = await _patientService.GetPatientByEmailAsync(email);
                if (patient == null)
                {
                    return NotFound("Patient not found.");
                }

                return Ok(patient);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

        [Authorize(Roles = "PATIENT")]
        [HttpGet("get-personal-data")]
        public async Task<IActionResult> GetPatientData()
        {
            try
            {
                var email = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.Email)?.Value;
                if (email == null)
                {
                    return BadRequest("Email claim not found.");
                }

                var patient = await _patientService.GetPatientByEmailAsync(email);
                if (patient == null)
                {
                    return NotFound("Patient not found.");
                }

                return Ok(patient);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

        [Authorize(Roles = "PATIENT")]
        [HttpPut()]
        public async Task<IActionResult> UpdatePatientHimself(UpdatePatientDTO dto)
        {
            try
            {
                 var email = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.Email)?.Value;
                //var email = "pmanuelpedromanuel@gmail.com";
                if (email == null)
                {
                    return BadRequest("Email claim not found.");
                }


                var updatedPatient = await _patientService.UpdatePatientHimselfAsync(email, dto);
                return Ok(updatedPatient);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

        [Authorize(Roles = "ADMIN")]
        [HttpPut("update/{id}")]
        public async Task<IActionResult> UpdatePatient(Guid id, [FromBody] UpdatePatientDTO dto)
        {
            try
            {
                var updatedPatient = await _patientService.UpdatePatientAsync(id, dto);
                return Ok(updatedPatient);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }
        
        [Authorize(Roles = "ADMIN")]
        [HttpDelete("delete/{email}")]
        public async Task<IActionResult> DeletePatient(string email)
        {
            try
            {
                var result = await _patientService.DeletePatientByEmailAsync(email);
                if (result)
                {
                    return Ok("Patient and user successfully deleted.");
                }

                return NotFound("Patient or user not found.");
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }

        [Authorize (Roles = "PATIENT")]
        [HttpDelete("delete-my-data")]
        public async Task<IActionResult> DeleteMyData()
        {
            try
            {
                var email = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.Email)?.Value;
                if (email == null)
                {
                    return BadRequest("Email claim not found.");
                }

                Task.Run(async () =>
                {
                    await _emailService.SendEmailAsync(email, "Confirm Deletion", "Please confirm your account deletion by clicking the link.");

                });
                // Assume confirmation is received (this would be handled by another endpoint in a real application)
                bool isConfirmed = true; // This should be replaced with actual confirmation logic

                await _emailService.SendEmailAsync(email, "Your account will be deleted in 30 days.", "Account deletion.");
                
                if (!isConfirmed)
                {
                    return BadRequest("Deletion not confirmed.");
                }
                var result = await _patientService.DeletePatientByEmailAsync(email);
                var resultUser = await _userService.DeleteUserByEmailAsync(email);

                if (result || resultUser)
                {
                    // Notify patient of deletion completion
                    await _emailService.SendEmailAsync(email, "Your account has been successfully deleted.","Deletion Complete");

                    return Ok("Patient and user successfully deleted.");
                }

                return NotFound("Patient or user not found.");
            }
            catch (Exception e)
            {
                return BadRequest(e.Message +e.StackTrace);
            }
        }
        
        [Authorize (Roles = "ADMIN")]
        [HttpGet("search/name")]
        public async Task<ActionResult<List<PatientDTO>>> SearchByName([FromQuery] string name)
        {
            try
            {
                var patients = await _patientService.SearchByNameAsync(name);
                return Ok(patients);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }
        
        [Authorize (Roles = "ADMIN")]
        [HttpGet("search/medicalRecordNumber")]
        public async Task<ActionResult<PatientDTO>> SearchByMedicalRecordNumber([FromQuery] string medicalRecordNumber)
        {
            try
            {
                var patient = await _patientService.GetPatientByMedicalRecordNumberAsync(medicalRecordNumber);
                return Ok(patient);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }
        
        [Authorize (Roles = "ADMIN")]
        [HttpGet("search/birthDate")]
        public async Task<ActionResult<List<PatientDTO>>> SearchByBirthDate([FromQuery] string birthDate)
        {
            try
            {
                var patients = await _patientService.SearchByBirthDateAsync(birthDate);
                return Ok(patients);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        }
        
        [Authorize(Roles = "ADMIN")]
        [HttpGet("search")]
        public async Task<ActionResult<List<PatientDTO>>> SearchPatients([FromQuery] string? name, [FromQuery] string? medicalRecordNumber,[FromQuery] string? birthDate)
        {
            try
            {
                var patients = await _patientService.SearchPatients(name, medicalRecordNumber, birthDate);
                return Ok(patients);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message + e.StackTrace);
            }
        } 
    }
}