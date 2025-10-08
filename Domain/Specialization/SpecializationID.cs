using System;
using System.Text.Json.Serialization;
using lapr5_2024_25_g5.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Specialization
{
    public class SpecializationID : UniqueID
    {
        [JsonConstructor]
        public SpecializationID(string value) : base(value)
        {
        }

        public SpecializationID(Guid value) : base(value)
        {
        }
    }
}