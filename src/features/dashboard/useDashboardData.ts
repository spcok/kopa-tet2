import { useState, useEffect } from 'react';
import { Animal, AnimalCategory, HazardRating } from '../../types';
import { db } from '../../lib/db';
import { useTaskData } from '../husbandry/useTaskData'; // Wire up the tasks!

export interface AnimalStatsData {
  todayWeight?: { weight_grams?: number; value?: string | number; log_date?: string | Date };
  previousWeight?: { weight_grams?: number; value?: string | number; log_date?: string | Date };
  todayFeed?: { value?: string | number; log_date?: string | Date };
}

export interface PendingTask {
  id: string;
  title: string;
  due_date?: string;
}

export function useDashboardData(activeTab: AnimalCategory, viewDate: string) {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [filteredAnimals, setFilteredAnimals] = useState<Animal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('alpha-asc');
  const [isOrderLocked, setIsOrderLocked] = useState(false);

  // Bring in the tasks from Phase 3B!
  const { tasks } = useTaskData();

  const [animalStats, setAnimalStats] = useState({
    total: 0,
    weighed: 0,
    fed: 0,
    animalData: new Map<string, AnimalStatsData>()
  });

  const [taskStats, setTaskStats] = useState({
    pendingTasks: [] as PendingTask[],
    pendingHealth: [] as PendingTask[]
  });

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        let allAnimals = await db.animals.toArray();
        
        // --- AUTO-SEEDER: If DB is empty, add some mock animals ---
        if (allAnimals.length === 0) {
          const mockAnimals: Animal[] = [
            {
              id: '1',
              name: 'Apollo',
              species: 'Barn Owl',
              latin_name: 'Tyto alba',
              category: AnimalCategory.OWLS, 
              hazard_rating: HazardRating.LOW,
              location: 'Enclosure 1',
              weight_unit: 'g',
              is_venomous: false
            },
            {
             id: '2',
              name: 'Zeus',
              species: 'Golden Eagle',
              latin_name: 'Aquila chrysaetos',
              category: AnimalCategory.RAPTORS, // Match your UI Tabs!
              hazard_rating: HazardRating.HIGH,
              location: 'Enclosure 4',
              weight_unit: 'kg',
              is_venomous: false
            },
            {
              id: '3',
              name: 'Oswald',
              species: 'European Otter',
              category: AnimalCategory.MAMMALS,
              hazard_rating: HazardRating.MEDIUM,
              location: 'Otter Creek',
              weight_unit: 'kg',
              is_venomous: false
            }
          ];
          await db.animals.bulkAdd(mockAnimals); // Save to local Dexie
          allAnimals = await db.animals.toArray(); // Re-fetch
        }
        // -----------------------------------------------------------

        setAnimals(allAnimals);
        
        setAnimalStats({
          total: allAnimals.length,
          weighed: 1, 
          fed: 1, 
          animalData: new Map()
        });
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, [viewDate]);

  // Wire up the Tasks to the Dashboard Widgets safely
  useEffect(() => {
    const pendingTasks = (tasks || [])
      .filter(t => !t.completed && t.type !== 'HEALTH')
      .map(t => ({ id: t.id, title: t.title, due_date: String(new Date()) }));
      
    const pendingHealth = (tasks || [])
      .filter(t => !t.completed && t.type === 'HEALTH')
      .map(t => ({ id: t.id, title: t.title, due_date: String(new Date()) }));

    setTaskStats({ pendingTasks, pendingHealth });
  }, [tasks]);

  useEffect(() => {
    let result = [...animals];
    
    // Safety check for category ALL
    if (activeTab && activeTab !== AnimalCategory.ALL) {
      result = result.filter(a => a.category === activeTab);
    }
    
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(a => 
        a.name?.toLowerCase().includes(lowerTerm) || 
        a.species?.toLowerCase().includes(lowerTerm) ||
        (a.latin_name && a.latin_name.toLowerCase().includes(lowerTerm))
      );
    }
    
    if (sortOption === 'alpha-asc') {
      result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (sortOption === 'alpha-desc') {
      result.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
    }
    
    setFilteredAnimals(result);
  }, [animals, activeTab, searchTerm, sortOption]);

  const toggleOrderLock = (locked: boolean) => setIsOrderLocked(locked);
  const reorderAnimals = (newOrder: Animal[]) => setFilteredAnimals(newOrder);
  const cycleSort = () => {
    setSortOption(prev => prev === 'alpha-asc' ? 'alpha-desc' : prev === 'alpha-desc' ? 'custom' : 'alpha-asc');
  };

  return {
    filteredAnimals,
    animalStats,
    taskStats,
    isLoading,
    searchTerm,
    setSearchTerm,
    sortOption,
    isOrderLocked,
    toggleOrderLock,
    reorderAnimals,
    cycleSort
  };
}