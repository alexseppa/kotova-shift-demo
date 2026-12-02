'use client';

import { useState } from 'react';
import { initialCleaners, initialShifts } from '@/lib/seed';
import { findAvailableSubstitutes } from '@/lib/matchCleaners';
import { AlertCircle, CheckCircle2, Clock, MapPin, UserX, ShieldAlert, Calendar } from 'lucide-react';

export default function Dashboard() {
  const [shifts, setShifts] = useState(initialShifts);
  const [cleaners] = useState(initialCleaners);
  const [selectedShiftId, setSelectedShiftId] = useState<string | null>(null);

  // Simuloi työntekijän sairastuminen
  const reportSick = (shiftId: string, cleanerId: string) => {
    setShifts(shifts.map(s => 
      s.id === shiftId 
        ? { ...s, assignedCleanerId: null, status: 'unassigned_urgent' } 
        : s
    ));
  };

  // Kiinnitä uusi tuuraaja vuoroon
  const assignSubstitute = (shiftId: string, cleanerId: string) => {
    setShifts(shifts.map(s => 
      s.id === shiftId 
        ? { ...s, assignedCleanerId: cleanerId, status: 'scheduled' } 
        : s
    ));
    setSelectedShiftId(null); // Sulje valikko
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-900">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <header className="flex justify-between items-center border-b pb-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Kotova - Työnjohto</h1>
            <p className="text-gray-500">Päivittäinen vuorosuunnittelu ja poikkeukset</p>
          </div>
          <button 
            onClick={() => {setShifts(initialShifts);setSelectedShiftId(null);}}
            className="text-sm bg-white border shadow-sm px-4 py-2 rounded hover:bg-gray-50">
            Nollaa demodata
          </button>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* VASEN: Vuorolista */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Clock className="w-5 h-5" /> Tulevat vuorot
            </h2>
            
            {shifts.map(shift => {
              const isUrgent = shift.status === 'unassigned_urgent';
              const assignedCleaner = cleaners.find(c => c.id === shift.assignedCleanerId);

              return (
               <div key={shift.id} className={`p-5 rounded-lg border shadow-sm ${isUrgent ? 'bg-red-50 border-red-200' : 'bg-white'}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{shift.siteName}</h3>
                  
                  {/* UUSI AIKA JA PAIKKA -OSIO ALKAA */}
                  <div className="text-gray-600 text-sm mt-2 space-y-1">
                    <p className="flex items-center gap-1 font-medium">
                      <Calendar className="w-4 h-4 text-blue-600" /> {shift.date} &nbsp;|&nbsp; 
                      <Clock className="w-4 h-4 ml-1 text-blue-600" /> {shift.startTime} - {shift.endTime}
                    </p>
                    <p className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {shift.address}
                    </p>
                  </div>
                  {/* UUSI AIKA JA PAIKKA -OSIO PÄÄTTYY */}
                  
                  {shift.requiredQualifications.length > 0 && (
                    <div className="flex gap-2 mt-3">
                          {shift.requiredQualifications.map(req => (
                            <span key={req} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                              {req}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="text-right">
                      {isUrgent ? (
                        <div className="space-y-2">
                          <span className="inline-flex items-center gap-1 text-red-600 font-bold bg-red-100 px-3 py-1 rounded-full text-sm">
                            <AlertCircle className="w-4 h-4" /> Tuuraaja puuttuu
                          </span>
                          <button 
                            onClick={() => setSelectedShiftId(shift.id)}
                            className="block w-full bg-red-600 text-white px-3 py-1.5 rounded text-sm hover:bg-red-700 transition"
                          >
                            Etsi tuuraaja
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <span className="inline-flex items-center gap-1 text-green-700 font-medium bg-green-50 px-3 py-1 rounded-full text-sm border border-green-200">
                            <CheckCircle2 className="w-4 h-4" /> {assignedCleaner?.name}
                          </span>
                          <button 
                            onClick={() => reportSick(shift.id, assignedCleaner!.id)}
                            className="block w-full text-gray-500 text-xs hover:text-red-600 flex items-center justify-end gap-1 transition"
                          >
                            <UserX className="w-3 h-3" /> Ilmoita sairauspoissaolo
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* OIKEA: Tuuraajan valinta */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Sijaisjärjestely</h2>
            
            {!selectedShiftId ? (
              <div className="bg-white p-6 rounded-lg border text-center text-gray-500 shadow-sm">
                Klikkaa avoimesta vuorosta &quot;Etsi tuuraaja&quot; nähdäksesi vapaat henkilöt.
                Voit luoda uuden sijaisuustarpeen klikkaamalla varatusta vuorosta &quot;Ilmoita sairauspoissaolo&quot;.
              </div>
           ) : (
          <div className="bg-white rounded-lg border shadow-lg overflow-hidden">
            <div className="bg-blue-900 text-white p-4 flex justify-between items-start">
              <div>
                <h3 className="font-medium">Sopivat tuuraajat</h3>
                {(() => {
                  const shift = shifts.find(s => s.id === selectedShiftId);
                  return shift ? (
                    <p className="text-blue-200 text-sm mt-1">
                      {shift.siteName} &nbsp;|&nbsp; {shift.date} klo {shift.startTime}-{shift.endTime}
                    </p>
                  ) : null;
                })()}
              </div>
              <button onClick={() => setSelectedShiftId(null)} className="text-blue-200 hover:text-white text-sm mt-0.5 transition">
                Sulje
              </button>
            </div>
            <div className="p-2 space-y-2 divide-y">
              {findAvailableSubstitutes(shifts.find(s => s.id === selectedShiftId)!, cleaners).map(({ cleaner, isMatch, missingQualifications }) => (
                    <div key={cleaner.id} className="p-3 pt-4 first:pt-3 flex justify-between items-center">
                      <div>
                        <p className={`font-medium ${!isMatch ? 'text-gray-400' : 'text-gray-900'}`}>
                          {cleaner.name}
                        </p>
                        {!isMatch && (
                          <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                            <ShieldAlert className="w-3 h-3" /> Puuttuu: {missingQualifications.join(', ')}
                          </p>
                        )}
                      </div>
                      <button
                        disabled={!isMatch}
                        onClick={() => assignSubstitute(selectedShiftId, cleaner.id)}
                        className={`px-3 py-1.5 rounded text-sm font-medium transition ${
                          isMatch 
                            ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' 
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Valitse
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}