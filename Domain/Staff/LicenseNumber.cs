using System.Text.Json.Serialization;
using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Staff
{
    public class LicenseNumber : EntityId
    {
        // Property to store the value for EF Core mapping
        [JsonPropertyName("value")]
        public string Value { get; private set; }

        [JsonConstructor]
        public LicenseNumber(string value) : base(value)
        {
            if (string.IsNullOrEmpty(value))
                throw new ArgumentException("License number cannot be empty.");
            this.Value = value;
        }

        // Method to create LicenseNumber from a string
        public LicenseNumber() : base(Guid.NewGuid().ToString()) // Default constructor
        {
            this.Value = Guid.NewGuid().ToString(); // Generating a new ID for initialization if needed
        }

        protected override object createFromString(string text)
        {
            return text; // License number is a string, so we just return the text
        }

        public override string AsString()
        {
            return Value; // Returns the string version of the LicenseNumber
        }
    }
}