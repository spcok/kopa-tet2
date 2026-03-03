import { useState, useEffect, useMemo } from 'react';
import { Animal, AnimalCategory, LogType, LogEntry, HazardRating, ConservationStatus } from '../../types';

export const useDailyLogData = (viewDate: string, activeCategory: AnimalCategory) => {
  const [isLoading, setIsLoading] = useState(true);
  const [sortOption, setSortOption] = useState('Name');
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // Mock Animals
  const mockAnimals: Animal[] = useMemo(() => [
    {
      id: '1',
      name: 'Barnaby',
      species: 'Barn Owl',
      latin_name: 'Tyto alba',
      category: AnimalCategory.OWLS,
      image_url: 'https://picsum.photos/seed/barnaby/400/400',
      weight_unit: 'g',
      location: 'Aviary 1',
      hazard_rating: HazardRating.LOW,
      is_venomous: false,
      red_list_status: ConservationStatus.LC,
    },
    {
      id: '2',
      name: 'Luna',
      species: 'Great Horned Owl',
      latin_name: 'Bubo virginianus',
      category: AnimalCategory.OWLS,
      image_url: 'https://picsum.photos/seed/luna/400/400',
      weight_unit: 'g',
      location: 'Aviary 2',
      hazard_rating: HazardRating.LOW,
      is_venomous: false,
      red_list_status: ConservationStatus.LC,
    },
    {
      id: '3',
      name: 'Rex',
      species: 'Bearded Dragon',
      latin_name: 'Pogona vitticeps',
      category: AnimalCategory.EXOTICS,
      image_url: 'https://picsum.photos/seed/rex/400/400',
      weight_unit: 'g',
      location: 'Vivarium 5',
      hazard_rating: HazardRating.LOW,
      is_venomous: false,
      red_list_status: ConservationStatus.LC,
    }
  ], []);

  const animals = useMemo(() => {
    return mockAnimals.filter(a => a.category === activeCategory || activeCategory === AnimalCategory.ALL);
  }, [activeCategory, mockAnimals]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Mock some logs for today
      setLogs([
        {
          id: 'l1',
          animal_id: '1',
          log_type: LogType.WEIGHT,
          log_date: viewDate,
          weight_grams: 345,
          value: '345g',
          created_at: new Date().toISOString(),
          created_by: 'System',
        },
        {
          id: 'l2',
          animal_id: '1',
          log_type: LogType.FEED,
          log_date: viewDate,
          value: '1x Mouse (M)',
          created_at: new Date().toISOString(),
          created_by: 'System',
        }
      ]);
    }, 500);
    return () => clearTimeout(timer);
  }, [viewDate, activeCategory]);

  const cycleSort = () => {
    const options = ['Name', 'Location', 'Status'];
    const currentIndex = options.indexOf(sortOption);
    setSortOption(options[(currentIndex + 1) % options.length]);
  };

  const getTodayLog = (animalId: string, type: LogType) => {
    return logs.find(l => l.animal_id === animalId && l.log_type === type && l.log_date === viewDate);
  };

  const handleQuickCheck = async (animalId: string, type: LogType) => {
    console.log(`Quick check for ${animalId} of type ${type}`);
    const newLog: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      animal_id: animalId,
      log_type: type,
      log_date: viewDate,
      value: 'Done',
      created_at: new Date().toISOString(),
      created_by: 'System',
    };
    setLogs(prev => [...prev, newLog]);
  };

  const addLogEntry = async (entry: Partial<LogEntry>) => {
    console.log('Adding/Updating log entry', entry);
    if (entry.id) {
      setLogs(prev => prev.map(log => log.id === entry.id ? { ...log, ...entry } : log));
    } else {
      const newLog: LogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        animal_id: entry.animal_id || '',
        log_type: entry.log_type || LogType.WEIGHT,
        log_date: entry.log_date || viewDate,
        ...entry,
        created_at: new Date().toISOString(),
        created_by: 'System',
      } as LogEntry;
      setLogs(prev => [...prev, newLog]);
    }
  };

  return {
    animals,
    isLoading,
    sortOption,
    cycleSort,
    getTodayLog,
    handleQuickCheck,
    addLogEntry
  };
};
