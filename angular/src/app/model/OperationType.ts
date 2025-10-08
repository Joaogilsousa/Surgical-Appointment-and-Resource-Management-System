export interface RequiredStaff {
  "staffRole": string,
  "staffSpecialization": string
}

export interface OperationType{
  "operationName": string,
  "requiredStaff": RequiredStaff[],
  "estimatedDuration": string,
  "operationTypeId": string,
  "isActive": boolean
}
