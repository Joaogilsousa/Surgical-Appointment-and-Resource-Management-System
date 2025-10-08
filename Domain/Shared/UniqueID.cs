using System;
using System.Text.Json.Serialization;
using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Shared
{
    public class UniqueID : EntityId
    {
        // Property to store the value for EF Core mapping
        [JsonPropertyName("value")]
        public Guid Value { get; private set; }

        [JsonConstructor]
        public UniqueID(string value) : base(value)
        {
            if (string.IsNullOrEmpty(value))
            {
                throw new ArgumentException("ID cannot be null or empty", nameof(value));
            }
            this.Value = new Guid(value);
        }

        public UniqueID(Guid value) : base(value)
        {
            this.Value = value;
        }

        protected override object createFromString(string text)
        {
            return text;
        }

        public override string AsString()
        {
            return Value.ToString();
        }

       
    }
}