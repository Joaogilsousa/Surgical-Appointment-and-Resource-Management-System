namespace lapr5_2024_25_g5.Services.Notification;

public interface IEmailService
{    
    public Task<string> SendEmailAsync(string email, string body, string subject);
}