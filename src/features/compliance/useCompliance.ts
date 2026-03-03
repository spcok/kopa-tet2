import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../lib/db';

export function useCompliance() {
  const animals = useLiveQuery(() => db.animals.toArray(), []);
  const logs = useLiveQuery(() => db.logEntries.toArray(), []);

  // Return a safe state
  return {
    animals: animals || [],
    logs: logs || [],
    isLoading: animals === undefined || logs === undefined,
    error: null
  };
}
