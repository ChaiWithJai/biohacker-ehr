# Violet Health EHR Boilerplate

An extensible, open-source Electronic Health Record (EHR) boilerplate built for biohackers and healthtech teams. This project combines a Rails backend with a Nuxt 3 frontend, following FHIR standards and FSF Health principles.

## Features

- **Rails API Backend** with FHIR-compliant data models
- **Nuxt 3 Frontend** with Vue 3 Composition API
- **Multi-tenancy** support for organizations/biohacker groups
- **Role-based Access Control** (Admin, Clinician, Researcher, Patient)
- **Core EHR Models**: Patient, Encounter, Observation, Condition, Medication, Lab
- **Audit Trails** and activity logging
- **Data Export** functionality with one-click patient record download
- **Extensible Architecture** for custom trackers (sleep, supplements, genomics)
- **Docker Support** for easy deployment

## Tech Stack

### Backend
- Ruby on Rails 7.x (API mode)
- PostgreSQL 14+
- FHIR-compliant JSON schemas
- JWT authentication
- PaperTrail for audit logging

### Frontend
- Nuxt 3
- Vue 3 with Composition API
- Tailwind CSS
- Pinia state management
- VueUse composables

## Project Structure

```
.
├── backend/          # Rails API backend
│   ├── app/
│   │   ├── models/   # EHR data models
│   │   ├── controllers/
│   │   └── serializers/
│   ├── db/
│   └── config/
├── frontend/         # Nuxt 3 frontend
│   ├── pages/        # File-based routing
│   ├── components/   # Vue components
│   ├── composables/  # Reusable composition functions
│   └── stores/       # Pinia stores
├── docs/            # Documentation and extension guides
└── docker/          # Docker configurations
```

## Quick Start

### Prerequisites
- Ruby 3.1+
- Node.js 18+
- PostgreSQL 14+

### Backend Setup
```bash
cd backend
bundle install
rails db:create db:migrate db:seed
rails server
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Docker Setup
```bash
docker-compose up
```

## API Endpoints

- `GET /api/v1/patients` - List patients
- `POST /api/v1/patients` - Create patient
- `GET /api/v1/encounters` - List encounters
- `GET /api/v1/observations` - List observations
- `GET /api/v1/export/:patient_id` - Export patient data

## Extending the Platform

This boilerplate is designed to be extended. See [docs/EXTENDING.md](docs/EXTENDING.md) for guides on:

- Adding custom trackers (supplements, sleep, exercise)
- Creating new FHIR resources
- Building plugins and modules
- Integrating wearable devices

## Security & Privacy

- All data encrypted at rest and in transit
- Audit trails for all data access
- User-controlled data export and deletion
- FHIR-compliant data schemas
- Role-based access control

## License

AGPL-3.0 - This project is free and open-source software that respects user freedom and healthcare data ownership.

## Contributing

Contributions are welcome! This is a community-driven project designed to empower biohackers and healthcare innovators.

## References

Built with inspiration from:
- [Violet Rails](https://github.com/restarone/violet_rails)
- [GNU Health](https://www.gnuhealth.org/)
- [OpenMRS](https://openmrs.org/)
- [FHIR Standard](https://www.hl7.org/fhir/)
- [FSF Health Resources](https://www.fsf.org/)

## Support

For questions and support, please open an issue on GitHub.
