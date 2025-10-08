export interface SlotDTO {
  startTime: Date;
  endTime: Date;
}

export interface Room {
  id: number;
  capacity: number;
  currentStatus: string;
  maintenanceSlots: SlotDTO[];
  type: string;
  assignedEquipment: string[];
  eventSlots: SlotDTO[];
}
