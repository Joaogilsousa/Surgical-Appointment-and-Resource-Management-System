import {Allergy} from './Allergy';
import {MedicalCondition} from './MedicalCondition';
import {Entry} from './Entry';

export interface MedicalRecord{
  "id": string,
  "patient": string,
  "allergies": Allergy[],
  "conditions": MedicalCondition[];
  "oldEntries": Entry[];
}
