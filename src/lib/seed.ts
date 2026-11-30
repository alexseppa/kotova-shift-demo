import { Cleaner, Shift } from '../types';

export const initialCleaners: Cleaner[] = [
  { id: 'c1', name: 'Matti Meikäläinen', qualifications: ['ajokortti', 'yhdistelmäkone'], status: 'active' },
  { id: 'c2', name: 'Sari Siivooja', qualifications: ['turvaselvitys', 'yhdistelmäkone'], status: 'active' },
  { id: 'c3', name: 'Ville Varahenkilö', qualifications: ['turvaselvitys', 'ajokortti', 'yhdistelmäkone'], status: 'active' },
  { id: 'c4', name: 'Anna Ahkera', qualifications: [], status: 'sick' },
];

export const initialShifts: Shift[] = [
  {
    id: 's1',
    siteName: 'Toimistokeskus Keilaniemi',
    address: 'Keilaranta 1, Espoo',
    startTime: '06:00',
    endTime: '10:00',
    requiredQualifications: ['yhdistelmäkone'],
    assignedCleanerId: 'c1',
    status: 'scheduled',
  },
  {
    id: 's2',
    siteName: 'Poliisiasema Vantaa',
    address: 'Kielotie 15, Vantaa',
    startTime: '08:00',
    endTime: '14:00',
    requiredQualifications: ['turvaselvitys'],
    assignedCleanerId: 'c2',
    status: 'scheduled',
  },
  // UUSI AVOIN KOHDE:
  {
    id: 's3',
    siteName: 'Terveyskeskus Hakunila',
    address: 'Laukkarinne 4, Vantaa',
    startTime: '10:00',
    endTime: '13:00',
    requiredQualifications: ['ajokortti'],
    assignedCleanerId: null, // Ei vielä siivoojaa
    status: 'unassigned_urgent', // Tila on heti avoin/kiireellinen
  },
];