# TASKS: Ship the Rails-only MVP (2–4 weeks)

1) Foundation (Day 1)
- Rails API app skeleton; db setup; seeds with non-PHI
- Gems: `json_schemer`, `fhir_models`, `pundit`, `paper_trail`, `rack-attack`
- Generators for resource scaffolds

2) FHIR Core (Week 1)
- Patient, Practitioner, PractitionerRole, Organization, Encounter, Observation, Device, CarePlan, Condition
- JSON Schema validation + OperationOutcome middleware
- Search params + pagination; ETag/If-Match

3) Security/Compliance (Week 1–2)
- RBAC with roles/scopes; consent model; audit logs (read/write)
- PII/PHI classification; encryption defaults; export/delete endpoints

4) Whoop Integration (Week 2)
- OAuth 2.1 exchange; refresh tokens; rate-limit/backfill jobs
- Mappers → FHIR Observations (HR, HRV, sleep stages, strain, recovery)

5) Dashboard (Week 2)
- Minimal Rails views or SPA shell: Patients, Encounters, Observations, Devices, Audit
- Redaction in list views; search/filter/pagination

6) Observability & Deploy (Week 2–3)
- Health/readiness, metrics, structured logs, tracing hooks
- Dockerfiles + sample IaC; backup/restore scripts; rotation policies

7) Docs & Samples (Week 3–4)
- README quickstart, CapabilityStatement, sample curl/Postman
- Compliance checklist; mapping tables; sample wearable app flow

