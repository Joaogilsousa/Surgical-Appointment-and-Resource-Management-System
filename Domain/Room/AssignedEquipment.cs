using System;
using System.Collections.Generic;
using System.Linq;
using DDDSample1.Domain.Shared;

namespace lapr5_2024_25_g5.Domain.Room
{
    public class AssignedEquipment : IValueObject
    {
        public List<string> EquipmentList { get; private set; }

        public AssignedEquipment(List<string> equipmentList)
        {
            EquipmentList = equipmentList ?? new List<string>();
        }

        public void AddEquipment(string equipment)
        {
            EquipmentList.Add(equipment);
        }

        public bool Equals(AssignedEquipment other)
        {
            return EquipmentList.SequenceEqual(other.EquipmentList);
        }
    }
}