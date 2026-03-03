import Dexie, { Table } from 'dexie';
import { Animal, LogEntry, Task, ClinicalNote, MARChart, QuarantineRecord, InternalMovement, ExternalTransfer, Timesheet, Holiday } from '../types';

export class AppDatabase extends Dexie {
  animals!: Table<Animal, string>;
  logEntries!: Table<LogEntry, string>;
  tasks!: Table<Task, string>;
  medical_logs!: Table<ClinicalNote, string>;
  mar_charts!: Table<MARChart, string>;
  quarantine_records!: Table<QuarantineRecord, string>;
  internal_movements!: Table<InternalMovement, string>;
  external_transfers!: Table<ExternalTransfer, string>;
  timesheets!: Table<Timesheet, string>;
  holidays!: Table<Holiday, string>;

  constructor() {
    super('KentOwlAcademyDB');
    this.version(4).stores({
      animals: 'id, name, species, category, location',
      logEntries: 'id, animal_id, log_type, log_date',
      tasks: 'id, animal_id, dueDate, completed',
      medical_logs: 'id, animal_id, date',
      mar_charts: 'id, animal_id, medication_name',
      quarantine_records: 'id, animal_id, status',
      internal_movements: 'id, animal_id, log_date, movement_type',
      external_transfers: 'id, animal_id, date, transfer_type',
      timesheets: 'id, staff_name, date, status',
      holidays: 'id, staff_name, status'
    });
  }
}

export const db = new AppDatabase();
