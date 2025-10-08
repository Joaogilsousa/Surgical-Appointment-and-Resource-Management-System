using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient;

public class Phone : IValueObject
{
    public string phoneNumber { get; private set; }

    private readonly string[] allowedFormats = { @"^(9|3519)[1236]\d{7}$" };

    protected Phone()
    {
        // Required by EF!!!
    }

    // This is a very simple implementation of a phone number validation, in a real world cenario there should be validators
    // for each country
    public Phone(string phoneNumber)
    {
        if (string.IsNullOrEmpty(phoneNumber))
        {
            throw new ArgumentNullException(nameof(phoneNumber));
        }

        if (!Guid.TryParse(phoneNumber, out _) && !allowedFormats.Any(format => IsValidFormat(phoneNumber, format)))
        {
            throw new ArgumentException("Phone number must be a valid Portuguese phone number");
        }

        this.phoneNumber = phoneNumber;
    }
    
    public Phone(Guid guid)
    {
        this.phoneNumber = $"anonymous-{guid.ToString()}";
    }

    private static bool IsValidFormat(string phoneNumber, string format)
    {
        return System.Text.RegularExpressions.Regex.IsMatch(phoneNumber, format);
    }
}