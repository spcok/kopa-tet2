import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../lib/db';
import { LogType } from '../../types';

export interface MissingRecordAlert {
  id: string;
  animal_name: string;
  alert_type: 'Missing Weight' | 'Overdue Checkup';
  days_overdue: number;
  severity: 'High' | 'Medium';
  animal_id: string;
}

export function useMissingRecordsData() {
  return useLiveQuery(async () => {
    const animals = await db.animals.toArray();
    const alerts: MissingRecordAlert[] = [];
    const now = new Date();

    for (const animal of animals) {
      if (animal.archived) continue;

      // Check Weights: last 14 days
      const lastWeight = await db.logEntries
        .where({ animal_id: animal.id, log_type: LogType.WEIGHT })
        .reverse()
        .first();
      
      const lastWeightDate = lastWeight ? new Date(lastWeight.log_date) : null;
      const daysSinceWeight = lastWeightDate 
        ? Math.floor((now.getTime() - lastWeightDate.getTime()) / (1000 * 60 * 60 * 24))
        : 999; // Assume overdue if no record

      if (daysSinceWeight > 14) {
        alerts.push({
          id: `weight-${animal.id}`,
          animal_name: animal.name,
          alert_type: 'Missing Weight',
          days_overdue: daysSinceWeight,
          severity: 'Medium',
          animal_id: animal.id
        });
      }

      // Check Medical: last 365 days for 'Checkup'
      const lastCheckup = await db.medical_logs
        .where({ animal_id: animal.id })
        .filter(note => note.note_text.toLowerCase().includes('checkup'))
        .reverse()
        .first();

      const lastCheckupDate = lastCheckup ? new Date(lastCheckup.date) : null;
      const daysSinceCheckup = lastCheckupDate
        ? Math.floor((now.getTime() - lastCheckupDate.getTime()) / (1000 * 60 * 60 * 24))
        : 999;

      if (daysSinceCheckup > 365) {
        alerts.push({
          id: `medical-${animal.id}`,
          animal_name: animal.name,
          alert_type: 'Overdue Checkup',
          days_overdue: daysSinceCheckup,
          severity: 'High',
          animal_id: animal.id
        });
      }
    }

    return alerts.sort((a, b) => b.days_overdue - a.days_overdue);
  }, []);
}
