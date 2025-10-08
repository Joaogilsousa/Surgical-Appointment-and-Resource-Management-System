using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;

namespace lapr5_2024_25_g5.Services.Notification
{
    public class EmailService : IEmailService
    {
        public async Task<string> SendEmailAsync(string email, string body, string subject)
        {
            // Email credentials
            //TODO encript credentials
            {
                // Email credentials
                //TODO encript credentials
                // var username = "job4u_g4@outlook.com";
                // var password = "sem4pi_g4";
                var username = "1220822@isep.ipp.pt";
                var password = "14C1a948!";
                var displayName = "Hospital Lapr5 G5";


                var smtpClient = new SmtpClient("smtp.office365.com")
                {
                    Port = 587,
                    EnableSsl = true,
                    Credentials = new NetworkCredential(username, password),
                };

                var mailMessage = new MailMessage
                {
                    From = new MailAddress(username, displayName),
                    Subject = subject,
                    Body = body,
                    IsBodyHtml = true,
                };

                mailMessage.To.Add(email);

                try
                {
                    await smtpClient.SendMailAsync(mailMessage);
                    return $"Email sent to {email} with subject 'Email Confirmation'";
                }
                catch (SmtpException e)
                {
                    return $"Failed to send email to {email}\nReason: {e.Message}";
                }
            }
        }
    }
}