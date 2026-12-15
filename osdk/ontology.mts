import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-nor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal or regulatory obligation derived from Norwegian statute (schema/statute.edn, src/statute/facts.cljk) that governs market-entry or procurement activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteCode: str(),
    obligationText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single entry in the country-level regional-culture catalog (src/culture/facts.cljk, schema/culture.edn) covering national dishes, protected products, beverages, crafts, festivals",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    category: str(),
    nameNorwegian: str(),
    summaryText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the market-entry compliance workflow (src/marketentry/phase.cljk) that an entity must complete to gain access to public-sector procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseDescription: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryRecord = defineObject({
  apiName: "RegistryRecord",
  displayName: "Registry Record",
  pluralDisplayName: "Registry Records",
  description: "An entity registration record in the market-entry registry (src/marketentry/registry.cljk) tracking organizations seeking public-sector procurement access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orgNumber: str(),
    orgName: str(),
    registrationDate: ts(),
    isOrgnrVerified: bool(),
    currentPhaseCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRecord = defineObject({
  apiName: "GovernanceRecord",
  displayName: "Governance Record",
  pluralDisplayName: "Governance Records",
  description: "A governance decision or audit entry produced by the market-entry compliance governor (src/marketentry/governor.cljk) enforcing the no-entity-missing invariant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    rationaleText: str(),
    decidedAt: ts(),
    isAuditLedgerEntry: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceOperation = defineObject({
  apiName: "ComplianceOperation",
  displayName: "Compliance Operation",
  pluralDisplayName: "Compliance Operations",
  description: "A discrete operational action in the market-entry pipeline (src/marketentry/operation.cljk) such as document validation, cross-check, or status transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationCode: str(),
    startedAt: ts(),
    completedAt: ts(),
    isSuccessful: bool(),
    resultSummary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStatutoryObligationAppliesToPhase = defineLink({
  apiName: "statutoryObligationAppliesToPhase",
  one: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "applicablePhases",
      displayName: "applicablePhases",
      pluralDisplayName: "applicablePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingObligations",
      displayName: "governingObligations",
      pluralDisplayName: "governingObligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryRecordInPhase = defineLink({
  apiName: "registryRecordInPhase",
  one: {
    object: objRegistryRecord,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registeredEntities",
      displayName: "registeredEntities",
      pluralDisplayName: "registeredEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceRecordForRegistryEntry = defineLink({
  apiName: "governanceRecordForRegistryEntry",
  one: {
    object: objGovernanceRecord,
    metadata: {
      apiName: "governedRegistryEntry",
      displayName: "governedRegistryEntry",
      pluralDisplayName: "governedRegistryEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceOperationOnRegistryEntry = defineLink({
  apiName: "complianceOperationOnRegistryEntry",
  one: {
    object: objComplianceOperation,
    metadata: {
      apiName: "targetRegistryEntry",
      displayName: "targetRegistryEntry",
      pluralDisplayName: "targetRegistryEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryRecord,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureCatalogEntryForCountry = defineLink({
  apiName: "cultureCatalogEntryForCountry",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "relatedObligations",
      displayName: "relatedObligations",
      pluralDisplayName: "relatedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyOrgnr = defineCreateObjectAction({
  objectType: objRegistryRecord,
  apiName: "verify-orgnr",
  displayName: "Verify Organization Number",
  description: "Verify the Norwegian organization number (orgnr) for a registry record, updating the isOrgnrVerified flag and resolving the orgnr-unverified tax flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgNumber: reqStr(),
    orgName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objRegistryRecord,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transition a registry record to the next market-entry phase, enforcing that all statutory obligations for the current phase are satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orgNumber: reqStr(),
    orgName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceRecord,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Create a governance decision record for a registry entry, writing to the audit ledger and enforcing the no-entity-missing invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    rationaleText: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteComplianceOperation = defineCreateObjectAction({
  objectType: objComplianceOperation,
  apiName: "execute-compliance-operation",
  displayName: "Execute Compliance Operation",
  description: "Initiate a compliance operation (validate, cross-check, transition, notify) against a registry entry and track its lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationCode: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "ingest-culture-catalog-entry",
  displayName: "Ingest Culture Catalog Entry",
  description: "Add a new entry to the country-level regional-culture catalog, requiring a source URL that was actually fetched and read, with no fabrication permitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    nameNorwegian: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
