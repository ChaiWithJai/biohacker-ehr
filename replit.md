# Violet Health EHR - Project Memory

## Overview
Open-source EHR boilerplate for biohackers and healthtech teams, combining Violet Rails principles with FSF Health standards. Rails backend + Nuxt 3 frontend with FHIR compliance.

## Current State
**Created:** October 26, 2025  
**Status:** Initial setup in progress

## Project Goals
1. Create minimal, extensible EHR foundation
2. Enable rapid commercial development on open-source base
3. Support biohacker-specific tracking (sleep, supplements, genomics)
4. Maintain FHIR compliance for interoperability
5. Respect user freedom and data ownership (FSF principles)

## Architecture

### Backend (Rails)
- Rails 7.x API mode
- PostgreSQL database
- FHIR-compliant models
- Multi-tenancy support
- Audit logging with PaperTrail
- JWT authentication
- Role-based access control

### Frontend (Nuxt 3)
- Vue 3 Composition API
- File-based routing
- Composables for reusability
- Tailwind CSS
- Pinia state management

### Core EHR Models
1. Patient
2. Encounter
3. Observation
4. Condition
5. Medication
6. Lab

## Recent Changes
- 2025-10-26: Project initialized with requirements document
- 2025-10-26: Created README and project documentation
- 2025-10-26: Task list created for MVP development

## User Preferences
- Use Nuxt 3 with best practices (composables, auto-imports, file-based routing)
- Focus on extensibility and clear documentation
- Prioritize open-source/FSF principles
- FHIR compliance is mandatory

## Tech Stack Rationale
- **Rails**: Mature, convention-over-configuration, strong ecosystem
- **Nuxt 3**: Best practices built-in, SSR support, great DX
- **PostgreSQL**: Robust, JSONB support for FHIR schemas
- **Docker**: Easy deployment and development parity

## Extension Points
- Plugin architecture for custom trackers
- FHIR resource extensions
- Wearable device integrations
- Custom form generators
- Multi-tenant customization

## Next Steps
1. Set up Rails backend with core models
2. Set up Nuxt 3 frontend
3. Configure PostgreSQL database
4. Implement authentication and RBAC
5. Create Docker configuration
6. Build sample extension (supplement tracker)

## References
- Violet Rails: https://github.com/restarone/violet_rails
- GNU Health models for reference
- OpenMRS/OpenEMR schemas
- FHIR R4 specification
