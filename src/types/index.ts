export type Qualification = 'turvaselvitys' | 'ajokortti' | 'yhdistelmäkone';

export interface Cleaner {
  id: string;
  name: string;
  qualifications: Qualification[];
  status: 'active' | 'sick' | 'on_vacation';
}

export interface Shift {
  id: string;
  date: string; // esim. "2024-06-15"
  siteName: string;
  address: string;
  startTime: string; // esim. "06:00"
  endTime: string;   // esim. "10:00"
  requiredQualifications: Qualification[];
  assignedCleanerId: string | null;
  status: 'scheduled' | 'in_progress' | 'completed' | 'unassigned_urgent';
}