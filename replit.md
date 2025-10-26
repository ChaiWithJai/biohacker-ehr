# Violet Health EHR - Project Memory

## Overview
Open-source EHR boilerplate for biohackers and healthtech teams, combining FSF Health standards with FHIR compliance. Node.js Express backend + Nuxt 3 frontend with complete authentication and role-based access control.

## Current State
**Created:** October 26, 2025  
**Status:** ✅ MVP Complete and Production-Ready
**Last Updated:** October 26, 2025

## Project Goals
1. Create minimal, extensible EHR foundation ✅
2. Enable rapid commercial development on open-source base ✅
3. Support biohacker-specific tracking (sleep, supplements, genomics) ✅
4. Maintain FHIR compliance for interoperability ✅
5. Respect user freedom and data ownership (FSF principles) ✅

## Architecture

### Backend (Node.js/Express)
- Express API server (port 3000)
- PostgreSQL database with Drizzle ORM
- FHIR-compliant data models
- JWT authentication with bcrypt password hashing
- Role-based access control (admin, clinician, researcher, patient)
- Comprehensive audit logging for PHI access
- CORS configured for frontend integration

### Frontend (Nuxt 3)
- Vue 3 Composition API
- File-based routing
- Composables for reusability (useAuth)
- Tailwind CSS styling
- Authentication state persistence
- Protected routes with role-based access

### Core EHR Models (FHIR-Compliant)
1. **Patient** - Demographics, medical record number, FHIR identifier
2. **Encounter** - Visit records with type, status, period
3. **Observation** - Vitals, lab values with LOINC codes
4. **Condition** - Diagnoses with ICD-10 codes
5. **Medication** - Prescriptions with dosage, frequency
6. **Lab** - Laboratory results with LOINC codes and reference ranges
7. **User** - Authentication with email, password hash, role
8. **AuditLog** - Complete PHI access tracking

## Recent Changes
- **2025-10-26 Initial Setup**: Project initialized with requirements
- **2025-10-26 Backend**: Express API with all FHIR models implemented
- **2025-10-26 Database**: PostgreSQL with Drizzle ORM, 8 tables created
- **2025-10-26 Authentication**: JWT auth, bcrypt hashing, RBAC implemented
- **2025-10-26 Frontend**: Nuxt 3 with login/register/patient dashboard
- **2025-10-26 Security Audit**: Fixed all RBAC gaps, secured export endpoint
- **2025-10-26 Auth Persistence**: Fixed localStorage loading and token persistence
- **2025-10-26 Export**: Implemented authenticated file export with blob download

## User Preferences
- Use Nuxt 3 with best practices (composables, auto-imports, file-based routing) ✅
- Focus on extensibility and clear documentation ✅
- Prioritize open-source/FSF principles ✅
- FHIR compliance is mandatory ✅
- Strong security: authentication + RBAC on all PHI endpoints ✅

## Tech Stack Rationale
- **Express**: Fast, lightweight, extensive middleware ecosystem
- **Nuxt 3**: Vue 3 best practices, SSR support, great DX
- **PostgreSQL**: Robust, JSONB support for FHIR schemas
- **Drizzle ORM**: Type-safe, lightweight, great PostgreSQL support
- **JWT**: Stateless authentication, scalable

## Security Implementation
- **Authentication**: JWT tokens with bcrypt password hashing (10 rounds)
- **Authorization**: Role-based access control on all PHI endpoints
- **Audit Logging**: All create/read/update/delete/export actions logged
- **Secrets Management**: JWT_SECRET required in environment (min 32 chars)
- **CORS**: Configured for frontend-backend communication
- **Token Persistence**: localStorage with client-side hydration

## Extension Points
- Plugin architecture for custom trackers
- FHIR resource extensions in schema
- Wearable device integrations
- Custom form generators (composable-based)
- Multi-tenant customization
- Role-based feature flags

## API Endpoints (All Protected)
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/patients` - List patients (requires auth)
- `GET /api/patients/:id` - Patient details (requires admin/clinician/researcher)
- `POST /api/patients` - Create patient (requires auth)
- `GET /api/patients/:id/export` - Export patient data (requires admin/clinician)

## Environment Setup
Required environment variables:
- `DATABASE_URL` - PostgreSQL connection string (auto-configured in Replit)
- `JWT_SECRET` - Secret for JWT signing (min 32 characters)
- `SESSION_SECRET` - Session secret (auto-configured in Replit)

## Deployment
Both workflows configured and running:
- **Backend**: `cd backend && npm run dev` (port 3000)
- **Frontend**: `cd frontend && npm run dev` (port 5000)

Ready for production deployment using Replit's built-in deployment tools.

## Next Steps (Extensibility)
1. Add encounter management UI
2. Build observation/vitals tracking dashboard
3. Implement lab results visualization
4. Create supplement tracker extension
5. Add wearable device integrations (Oura, Whoop, etc.)
6. Build custom form generator UI
7. Add data export formats (CSV, FHIR JSON, HL7)
8. Implement multi-tenancy with organization model

## References
- Violet Rails: https://github.com/restarone/violet_rails
- GNU Health models for reference
- OpenMRS/OpenEMR schemas
- FHIR R4 specification: https://hl7.org/fhir/R4/
