# DECISION: Rails-only over GNU Health integration

- GNU Health FHIR server is read-only for core resources; Tryton models require multi-model joins for demographics; no wearable model.
- Violet Rails JSONB, schema-less store is a poor fit for strict FHIR unless we add a validator layer anyway.
- Building sync + custom Tryton module blows past timeline; maintenance burden high.
- **Therefore**: implement FHIR R4 directly in Rails; treat GNU Health as reference only.
