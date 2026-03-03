import { useState, useEffect } from 'react';
import { Animal, LogEntry, Task, LogType, AnimalCategory, HazardRating, ConservationStatus } from '../../types';

export function useAnimalProfileData(animalId: string) {
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Mock data fetching
    const timer = setTimeout(() => {
      const mockAnimal: Animal = {
        id: animalId,
        name: 'Barnaby',
        species: 'Barn Owl',
        category: AnimalCategory.OWLS,
        location: 'Aviary 4',
        image_url: 'https://picsum.photos/seed/owl/800/800',
        hazard_rating: HazardRating.LOW,
        is_venomous: false,
        weight_unit: 'g',
        dob: '2020-05-15',
        sex: 'Male',
        microchip_id: '985112345678901',
        ring_number: 'KOA-2020-001',
        red_list_status: ConservationStatus.LC,
        description: 'A healthy male Barn Owl with distinctive heart-shaped facial disc. Very responsive to training.',
        critical_husbandry_notes: [
          'Sensitive to high winds',
          'Requires daily weight monitoring during flight season'
        ],
        target_day_temp_c: 22,
        target_night_temp_c: 15,
        target_humidity_min_percent: 40,
        target_humidity_max_percent: 60,
        misting_frequency: 'Twice weekly',
        acquisition_date: '2020-08-10',
        origin: 'Captive Bred - Local Breeder',
        flying_weight_g: 320
      };

      const mockLogs: LogEntry[] = [
        {
          id: '1',
          animal_id: animalId,
          log_type: LogType.WEIGHT,
          log_date: new Date().toISOString(),
          value: '325g',
          weight_grams: 325,
          user_initials: 'JC'
        },
        {
          id: '2',
          animal_id: animalId,
          log_type: LogType.FEED,
          log_date: new Date(Date.now() - 86400000).toISOString(),
          value: '1x Day Old Chick',
          notes: 'Ate well, very keen.',
          user_initials: 'JC'
        },
        {
          id: '3',
          animal_id: animalId,
          log_type: LogType.HEALTH,
          log_date: new Date(Date.now() - 172800000).toISOString(),
          value: 'Routine Checkup',
          notes: 'Clear eyes, good feather condition.',
          health_record_type: 'General',
          user_initials: 'VT'
        }
      ];

      const mockTasks: Task[] = [
        {
          id: '1',
          animalId: animalId,
          title: 'Beak Trim',
          notes: 'Slight overgrowth on upper mandible.',
          dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
          completed: false
        },
        {
          id: '2',
          animalId: animalId,
          title: 'Aviary Deep Clean',
          dueDate: new Date().toISOString(),
          completed: true
        }
      ];

      setAnimal(mockAnimal);
      setLogs(mockLogs);
      setTasks(mockTasks);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [animalId]);

  const archiveAnimal = async (reason: string, type: 'Disposition' | 'Death') => {
    console.log(`Archiving animal ${animalId} with reason: ${reason} and type: ${type}`);
    // In a real app, this would update the local DB
    if (animal) {
      setAnimal({ ...animal, archived: true });
    }
  };

  return {
    animal,
    logs,
    tasks,
    orgProfile: { name: 'Kent Owl Academy', logo_url: '' },
    allAnimals: [],
    isLoading,
    archiveAnimal
  };
}
