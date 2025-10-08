export interface Appointment {
  appointmentID: string;
  operationID: string;
  roomID: number;
  dateTime: Date;
  status: string;
  operatingTeam: string[];
}
