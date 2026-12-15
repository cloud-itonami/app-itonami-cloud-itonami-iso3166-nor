export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-nor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiiso3166nor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Nor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Norway Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Norway's public-sector market-entry and procurement compliance service, covering statutory obligations, regional culture catalogs, market-entry phases, and governance records under ISO 31" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-iso3166-nor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryObligation": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "RegistryRecord": "entityId",
  "GovernanceRecord": "entityId",
  "ComplianceOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-orgnr": {
    "objectType": "RegistryRecord",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "RegistryRecord",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceRecord",
    "primaryKey": "entityId"
  },
  "execute-compliance-operation": {
    "objectType": "ComplianceOperation",
    "primaryKey": "entityId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
