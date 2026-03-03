import { useState, useMemo } from 'react';
import { Task, Animal, User, LogType, AnimalCategory, HazardRating } from '../../types';

// Mock data
const mockAnimals: Animal[] = [
  {
    id: 'a1',
    name: 'Barnaby',
    species: 'Barn Owl',
    category: AnimalCategory.OWLS,
    location: 'Aviary 1',
    hazard_rating: HazardRating.LOW,
    is_venomous: false,
    weight_unit: 'g'
  },
  {
    id: 'a2',
    name: 'Zeus',
    species: 'Golden Eagle',
    category: AnimalCategory.RAPTORS,
    location: 'Aviary 2',
    hazard_rating: HazardRating.HIGH,
    is_venomous: false,
    weight_unit: 'kg'
  }
];

const mockUsers: User[] = [
  { id: 'u1', name: 'John Doe', initials: 'JD', role: 'KEEPER' },
  { id: 'u2', name: 'Jane Smith', initials: 'JS', role: 'ADMIN' }
];

const initialTasks: Task[] = [
  {
    id: 't1',
    title: 'Morning Feed',
    type: LogType.FEED,
    animalId: 'a1',
    dueDate: new Date().toISOString().split('T')[0],
    completed: false,
    assignedTo: 'u1'
  },
  {
    id: 't2',
    title: 'Health Check',
    type: LogType.HEALTH,
    animalId: 'a2',
    dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday (overdue)
    completed: false,
    assignedTo: 'u2'
  },
  {
    id: 't3',
    title: 'Clean Enclosure',
    type: LogType.GENERAL,
    animalId: 'a1',
    dueDate: new Date().toISOString().split('T')[0],
    completed: true,
    assignedTo: 'u1'
  }
];

export const useTaskData = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<'assigned' | 'pending' | 'completed'>('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading] = useState(false);

  const currentUser = mockUsers[0];

  const addTask = (newTask: Omit<Task, 'id' | 'completed'>) => {
    const task: Task = {
      ...newTask,
      id: Math.random().toString(36).substr(2, 9),
      completed: false
    };
    setTasks(prev => [...prev, task]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleTaskCompletion = (task: Task) => {
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t));
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Filter by completion status
      if (filter === 'completed' && !task.completed) return false;
      if (filter === 'pending' && task.completed) return false;
      if (filter === 'assigned' && (task.assignedTo !== currentUser.id || task.completed)) return false;

      // Filter by search term
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const animalName = mockAnimals.find(a => a.id === task.animalId)?.name.toLowerCase() || '';
        const userName = mockUsers.find(u => u.id === task.assignedTo)?.name.toLowerCase() || '';
        
        return (
          task.title.toLowerCase().includes(searchLower) ||
          (task.type && task.type.toLowerCase().includes(searchLower)) ||
          animalName.includes(searchLower) ||
          userName.includes(searchLower)
        );
      }

      return true;
    });
  }, [tasks, filter, searchTerm, currentUser.id]);

  return {
    tasks: filteredTasks,
    animals: mockAnimals,
    users: mockUsers,
    isLoading,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    currentUser
  };
};
