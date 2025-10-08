export interface Slot {
  startTime: Date;
  endTime: Date;
}

export interface Staff {
  licenseNumber?: string; // Campo opcional, gerado automaticamente no backend
  fullName: string;
  specialization: string;
  email: string;
  phone: string;
  availabilitySlots: Slot[];
}
