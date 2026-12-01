import { Cleaner, Shift } from '../types';

const today = new Date();
const tomorrow = new Date();
tomorrow.setDate(today.getDate() + 1);

const formatDate = (date: Date) => new Intl.DateTimeFormat('fi-FI').format(date);

export const initialCleaners: Cleaner[] = [
  { id: 'c1', name: 'Matti Meikäläinen', qualifications: ['ajokortti', 'yhdistelmäkone'], status: 'active' },
  { id: 'c2', name: 'Sari Siivooja', qualifications: ['turvaselvitys', 'yhdistelmäkone'], status: 'active' },
  { id: 'c3', name: 'Ville Varahenkilö', qualifications: ['turvaselvitys', 'ajokortti', 'yhdistelmäkone'], status: 'active' },
  { id: 'c4', name: 'Anna Ahkera', qualifications: [], status: 'sick' },
];

export const initialShifts: Shift[] = [
  {
    id: 's1',
    date: formatDate(today),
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
    date: formatDate(today),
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
    date: formatDate(tomorrow),
    siteName: 'Terveyskeskus Hakunila',
    address: 'Laukkarinne 4, Vantaa',
    startTime: '10:00',
    endTime: '13:00',
    requiredQualifications: ['ajokortti'],
    assignedCleanerId: null, // Ei vielä siivoojaa
    status: 'unassigned_urgent', // Tila on heti avoin/kiireellinen
  },
];