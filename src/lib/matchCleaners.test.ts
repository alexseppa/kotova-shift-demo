import { describe, it, expect } from 'vitest';
import { findAvailableSubstitutes } from './matchCleaners';
import { Shift, Cleaner } from '../types';

describe('findAvailableSubstitutes', () => {
  const mockShift: Shift = {
    id: 'test-shift',
    date: '2.12.2026',
    siteName: 'Testikohde',
    address: 'Testikatu 1',
    startTime: '10:00',
    endTime: '14:00',
    requiredQualifications: ['ajokortti', 'turvaselvitys'],
    assignedCleanerId: null,
    status: 'unassigned_urgent',
  };

  it('merkitsee työntekijän sopivaksi (isMatch: true), kun kaikki vaatimukset täyttyvät', () => {
    const cleaners: Cleaner[] = [
      {
        id: '1',
        name: 'Täydellinen Tuuraaja',
        qualifications: ['ajokortti', 'turvaselvitys', 'yhdistelmäkone'],
        status: 'active',
      },
    ];

    const result = findAvailableSubstitutes(mockShift, cleaners);

    expect(result[0].isMatch).toBe(true);
    expect(result[0].missingQualifications).toHaveLength(0);
  });

  it('listaa puuttuvat pätevyydet, jos vaatimus ei täyty', () => {
    const cleaners: Cleaner[] = [
      {
        id: '2',
        name: 'Vajaa Tuuraaja',
        qualifications: ['ajokortti'],
        status: 'active',
      },
    ];

    const result = findAvailableSubstitutes(mockShift, cleaners);

    expect(result[0].isMatch).toBe(false);
    expect(result[0].missingQualifications).toContain('turvaselvitys');
  });

  it('estää sairaan tai lomalla olevan työntekijän valinnan pätevyyksistä huolimatta', () => {
    const cleaners: Cleaner[] = [
      {
        id: '3',
        name: 'Sairas Tuuraaja',
        qualifications: ['ajokortti', 'turvaselvitys'],
        status: 'sick',
      },
    ];

    const result = findAvailableSubstitutes(mockShift, cleaners);

    expect(result[0].isMatch).toBe(false);
    expect(result[0].missingQualifications.length).toBeGreaterThan(0);
  });
});