import { pgTable, text, serial, timestamp, jsonb, integer, boolean } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role').notNull().default('patient'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

export const patients = pgTable('patients', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  dateOfBirth: timestamp('date_of_birth'),
  gender: text('gender'),
  email: text('email'),
  phone: text('phone'),
  fhirData: jsonb('fhir_data'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

export const encounters = pgTable('encounters', {
  id: serial('id').primaryKey(),
  patientId: integer('patient_id').notNull().references(() => patients.id),
  type: text('type').notNull(),
  status: text('status').notNull().default('planned'),
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date'),
  notes: text('notes'),
  fhirData: jsonb('fhir_data'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

export const observations = pgTable('observations', {
  id: serial('id').primaryKey(),
  patientId: integer('patient_id').notNull().references(() => patients.id),
  encounterId: integer('encounter_id').references(() => encounters.id),
  type: text('type').notNull(),
  category: text('category').notNull(),
  value: text('value').notNull(),
  unit: text('unit'),
  observedAt: timestamp('observed_at').notNull(),
  fhirData: jsonb('fhir_data'),
  createdAt: timestamp('created_at').defaultNow()
});

export const conditions = pgTable('conditions', {
  id: serial('id').primaryKey(),
  patientId: integer('patient_id').notNull().references(() => patients.id),
  code: text('code').notNull(),
  name: text('name').notNull(),
  severity: text('severity'),
  status: text('status').notNull().default('active'),
  onsetDate: timestamp('onset_date'),
  fhirData: jsonb('fhir_data'),
  createdAt: timestamp('created_at').defaultNow()
});

export const medications = pgTable('medications', {
  id: serial('id').primaryKey(),
  patientId: integer('patient_id').notNull().references(() => patients.id),
  name: text('name').notNull(),
  dosage: text('dosage'),
  frequency: text('frequency'),
  status: text('status').notNull().default('active'),
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date'),
  fhirData: jsonb('fhir_data'),
  createdAt: timestamp('created_at').defaultNow()
});

export const labs = pgTable('labs', {
  id: serial('id').primaryKey(),
  patientId: integer('patient_id').notNull().references(() => patients.id),
  encounterId: integer('encounter_id').references(() => encounters.id),
  testName: text('test_name').notNull(),
  result: text('result').notNull(),
  referenceRange: text('reference_range'),
  status: text('status').notNull().default('final'),
  testDate: timestamp('test_date').notNull(),
  fhirData: jsonb('fhir_data'),
  createdAt: timestamp('created_at').defaultNow()
});

export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  action: text('action').notNull(),
  resource: text('resource').notNull(),
  resourceId: integer('resource_id'),
  details: jsonb('details'),
  ipAddress: text('ip_address'),
  createdAt: timestamp('created_at').defaultNow()
});
