export enum AnimalCategory {
  ALL = 'ALL',
  OWLS = 'OWLS',
  RAPTORS = 'RAPTORS',
  MAMMALS = 'MAMMALS',
  REPTILES = 'REPTILES',
  INVERTEBRATES = 'INVERTEBRATES',
  AMPHIBIANS = 'AMPHIBIANS',
  EXOTICS = 'EXOTICS'
}

export enum ConservationStatus {
  NE = 'NE',
  DD = 'DD',
  LC = 'LC',
  NT = 'NT',
  VU = 'VU',
  EN = 'EN',
  CR = 'CR',
  EW = 'EW',
  EX = 'EX'
}

export enum HazardRating {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  KEEPER = 'KEEPER'
}

export enum HealthRecordType {
  OBSERVATION = 'OBSERVATION',
  MEDICATION = 'MEDICATION',
  SURGERY = 'SURGERY',
  VACCINATION = 'VACCINATION',
  EXAM = 'EXAM'
}

export enum HealthCondition {
  HEALTHY = 'HEALTHY',
  CONCERN = 'CONCERN',
  CRITICAL = 'CRITICAL',
  DECEASED = 'DECEASED'
}

export enum LogType {
  GENERAL = 'GENERAL',
  WEIGHT = 'WEIGHT',
  FEED = 'FEED',
  FLIGHT = 'FLIGHT',
  TRAINING = 'TRAINING',
  TEMPERATURE = 'TEMPERATURE',
  HEALTH = 'HEALTH',
  EVENT = 'EVENT',
  MISTING = 'MISTING',
  WATER = 'WATER',
  DAILY_ROUND = 'DAILY_ROUND'
}

export enum MovementType {
  TRANSFER = 'TRANSFER',
  ACQUISITION = 'ACQUISITION',
  DISPOSITION = 'DISPOSITION'
}

export enum TransferType {
  ARRIVAL = 'Arrival',
  DEPARTURE = 'Departure'
}

export enum TransferStatus {
  PENDING = 'Pending',
  COMPLETED = 'Completed'
}

export enum TimesheetStatus {
  ACTIVE = 'Active',
  COMPLETED = 'Completed'
}

export enum LeaveType {
  ANNUAL = 'Annual',
  SICK = 'Sick',
  UNPAID = 'Unpaid',
  OTHER = 'Other'
}

export enum HolidayStatus {
  PENDING = 'Pending',
  APPROVED = 'Approved',
  DECLINED = 'Declined'
}

export interface Animal {
  id: string;
  name: string;
  species: string;
  latin_name?: string;
  category: AnimalCategory;
  location: string;
  image_url?: string;
  hazard_rating: HazardRating;
  is_venomous: boolean;
  weight_unit: 'g' | 'oz' | 'lbs_oz' | 'kg';
  dob?: string;
  is_dob_unknown?: boolean;
  sex?: 'Male' | 'Female' | 'Unknown';
  microchip_id?: string;
  ring_number?: string;
  has_no_id?: boolean;
  red_list_status?: ConservationStatus;
  description?: string;
  special_requirements?: string;
  critical_husbandry_notes?: string[];
  target_day_temp_c?: number;
  target_night_temp_c?: number;
  target_humidity_min_percent?: number;
  target_humidity_max_percent?: number;
  misting_frequency?: string;
  acquisition_date?: string;
  origin?: string;
  sire_id?: string;
  dam_id?: string;
  flying_weight_g?: number;
  is_group_animal?: boolean;
  display_order?: number;
  archived?: boolean;
  is_quarantine?: boolean;
  distribution_map_url?: string;
}

export interface LogEntry {
  id: string;
  animal_id: string;
  log_type: LogType;
  log_date: string;
  // Aliases for legacy code compatibility
  type?: LogType;
  date?: string;
  value: string;
  notes?: string;
  user_initials?: string;
  weight_grams?: number;
  health_record_type?: string;
  // Temperature fields
  basking_temp_c?: number;
  cool_temp_c?: number;
  temperature_c?: number;
  created_at?: string;
  created_by?: string;
}

export interface Task {
  id: string;
  animal_id?: string;
  animalId?: string;
  title: string;
  notes?: string;
  due_date?: string;
  dueDate: string;
  completed: boolean;
  type?: LogType;
  recurring?: boolean;
  assignedTo?: string;
}

export interface UserPermissions {
  dashboard: boolean;
  dailyLog: boolean;
  tasks: boolean;
  medical: boolean;
  movements: boolean;
  safety: boolean;
  maintenance: boolean;
  settings: boolean;
  flightRecords: boolean;
  feedingSchedule: boolean;
  attendance: boolean;
  holidayApprover: boolean;
  attendanceManager: boolean;
  reports: boolean;
  rounds: boolean;
  userManagement?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  initials: string;
  job_position?: string;
  permissions?: Partial<UserPermissions>;
}

export type User = UserProfile;

export interface OrgProfile {
  name: string;
  logo_url: string;
}

export interface ClinicalNote {
  id: string;
  animal_id: string;
  animal_name: string;
  date: string;
  note_type: string;
  note_text: string;
  recheck_date?: string;
  staff_initials: string;
}

export interface MARChart {
  id: string;
  animal_id: string;
  animal_name: string;
  medication: string;
  dosage: string;
  frequency: string;
  start_date: string;
  end_date?: string;
  status: 'Active' | 'Completed';
  instructions: string;
  administered_dates: string[];
}

export interface QuarantineRecord {
  id: string;
  animal_id: string;
  animal_name: string;
  reason: string;
  start_date: string;
  end_date: string;
  status: 'Active' | 'Cleared';
  isolation_notes: string;
}

export interface InternalMovement {
  id: string;
  animal_id: string;
  animal_name: string;
  log_date: string;
  movement_type: MovementType;
  source_location: string;
  destination_location: string;
  notes?: string;
  created_by: string;
}

export interface ExternalTransfer {
  id: string;
  animal_id: string;
  animal_name: string;
  transfer_type: TransferType;
  date: string;
  institution: string;
  transport_method: string;
  cites_article_10_ref: string;
  status: TransferStatus;
  notes?: string;
}

export interface Timesheet {
  id: string;
  staff_name: string;
  date: string;
  clock_in: string;
  clock_out?: string;
  total_hours?: number;
  notes?: string;
  status: TimesheetStatus;
}

export interface Holiday {
  id: string;
  staff_name: string;
  start_date: string;
  end_date: string;
  leave_type: LeaveType;
  status: HolidayStatus;
  notes?: string;
}
