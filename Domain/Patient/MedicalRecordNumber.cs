using System.Text.Json.Serialization;
using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Patient
{
    public class MedicalRecordNumber : EntityId 
    {
        // Property to store the value for EF Core mapping
        [JsonPropertyName("value")]
        public Guid Value { get; private set; }
        
        
        public MedicalRecordNumber()
        {
        }
        
        [JsonConstructor]
        public MedicalRecordNumber(Guid value) : base(value)
        {
            this.Value = value;
        }

        public MedicalRecordNumber(string value) : base(new Guid(value))
        {
            this.Value = new Guid(value);
        }


        protected override object createFromString(string text)
        {
            return new Guid(text);
        }

        public override string AsString()
        {
            return Value.ToString();
        }

        public Guid AsGuid()
        {
            return Value;
        }

    }
}