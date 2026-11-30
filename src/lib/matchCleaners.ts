import { Cleaner, Shift } from '../types';

/**
 * Etsii vuoroon sopivat tuuraajat.
 * Säännöt:
 * 1. Työntekijän on oltava aktiivinen (ei sairaana/lomalla).
 * 2. Työntekijällä on oltava kaikki kohteen vaatimat pätevyydet.
 * 3. (Laajennusideana tulevaisuudessa: Ei päällekkäistä vuoroa)
 */
export function findAvailableSubstitutes(
  targetShift: Shift,
  allCleaners: Cleaner[]
): { cleaner: Cleaner; isMatch: boolean; missingQualifications: string[] }[] {
  
  return allCleaners.map(cleaner => {
    // 1. Tarkista status
    if (cleaner.status !== 'active') {
      return { cleaner, isMatch: false, missingQualifications: ['Ei aktiivinen (sairas/loma)'] };
    }

    // 2. Tarkista pätevyydet
    const missing = targetShift.requiredQualifications.filter(
      req => !cleaner.qualifications.includes(req)
    );

    return {
      cleaner,
      isMatch: missing.length === 0,
      missingQualifications: missing
    };
  });
}