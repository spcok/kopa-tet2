import { useState, useEffect, useCallback } from 'react';
import { ClinicalNote, MARChart, QuarantineRecord, AnimalCategory, HazardRating, Animal } from '../../types';
import { db } from '../../lib/db';

export function useMedicalData() {
  const [clinicalNotes, setClinicalNotes] = useState<ClinicalNote[]>([]);
  const [marCharts, setMarCharts] = useState<MARChart[]>([]);
  const [quarantineRecords, setQuarantineRecords] = useState<QuarantineRecord[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      // --- AUTO-SEEDER ---
      const existingAnimals = await db.animals.toArray();
      if (existingAnimals.length === 0) {
        await db.animals.bulkAdd([
          { id: '1', name: 'Apollo', species: 'Barn Owl', category: AnimalCategory.OWLS, hazard_rating: HazardRating.LOW, location: 'Enclosure 1', weight_unit: 'g', is_venomous: false },
          { id: '2', name: 'Zeus', species: 'Golden Eagle', category: AnimalCategory.RAPTORS, hazard_rating: HazardRating.HIGH, location: 'Enclosure 4', weight_unit: 'kg', is_venomous: false }
        ]);
      }
      
      const fetchedAnimals = await db.animals.toArray();
      setAnimals(fetchedAnimals);

      // Mock Data
      setClinicalNotes([
        { id: '1', animal_id: '1', animal_name: 'Apollo', date: '2026-03-01', note_type: 'Checkup', note_text: 'Routine checkup, healthy.', recheck_date: '2026-06-01', staff_initials: 'JC' },
        { id: '2', animal_id: '2', animal_name: 'Zeus', date: '2026-03-02', note_type: 'Injury', note_text: 'Minor wing abrasion.', recheck_date: '2026-03-05', staff_initials: 'AB' },
        { id: '3', animal_id: '1', animal_name: 'Apollo', date: '2026-03-03', note_type: 'Illness', note_text: 'Slightly lethargic.', recheck_date: '2026-03-04', staff_initials: 'JC' }
      ]);
      setMarCharts([{ id: '1', animal_id: '2', animal_name: 'Zeus', medication: 'Meloxicam', dosage: '0.5ml', frequency: 'SID', start_date: '2026-03-01', end_date: '2026-03-07', status: 'Active', instructions: 'Give with food', administered_dates: [] }]);
      setQuarantineRecords([{ id: '1', animal_id: '1', animal_name: 'Apollo', reason: 'New arrival', start_date: '2026-03-01', end_date: '2026-03-31', status: 'Active', isolation_notes: 'Standard 30-day quarantine.' }]);
    } catch (error) {
      console.error("Failed to load medical data:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const addClinicalNote = async (note: Omit<ClinicalNote, 'id' | 'animal_name'>) => {
    const animal = await db.animals.get(note.animal_id);
    const newNote: ClinicalNote = {
      ...note,
      id: crypto.randomUUID(),
      animal_name: animal?.name || 'Unknown'
    };
    await db.medical_logs.add(newNote);
    await loadData(); // Re-fetch
  };

  const updateClinicalNote = async (note: ClinicalNote) => {
    await db.medical_logs.update(note.id, note);
    await loadData();
  };

  const addMarChart = async (chart: Omit<MARChart, 'id' | 'animal_name' | 'administered_dates' | 'status'>) => {
    const animal = await db.animals.get(chart.animal_id);
    const newChart: MARChart = {
      ...chart,
      id: crypto.randomUUID(),
      animal_name: animal?.name || 'Unknown',
      administered_dates: [],
      status: 'Active'
    };
    await db.mar_charts.add(newChart);
    await loadData(); // Re-fetch
  };

  const updateMarChart = async (chart: MARChart) => {
    const { id, ...updateData } = chart;
    await db.mar_charts.update(id, updateData);
    await loadData();
  };

  const signOffDose = async (chartId: string, dateIso: string) => {
    const chart = await db.mar_charts.get(chartId);
    if (chart) {
      await db.mar_charts.update(chartId, {
        administered_dates: [...chart.administered_dates, dateIso]
      });
      await loadData(); // Re-fetch
    }
  };

  const addQuarantineRecord = async (record: Omit<QuarantineRecord, 'id' | 'animal_name' | 'status'>) => {
    const animal = await db.animals.get(record.animal_id);
    const newRecord: QuarantineRecord = {
      ...record,
      id: crypto.randomUUID(),
      animal_name: animal?.name || 'Unknown',
      status: 'Active'
    };
    await db.quarantine_records.add(newRecord);
    await loadData(); // Re-fetch
  };

  const updateQuarantineRecord = async (record: QuarantineRecord) => {
    await db.quarantine_records.update(record.id, record);
    await loadData();
  };

  return { clinicalNotes, marCharts, quarantineRecords, animals, isLoading, addClinicalNote, updateClinicalNote, addMarChart, updateMarChart, signOffDose, addQuarantineRecord, updateQuarantineRecord };
}
