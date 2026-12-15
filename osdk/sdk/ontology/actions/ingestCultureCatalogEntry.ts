import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCultureCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3Code: {
      displayName: 'Iso3Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nameNorwegian: {
      displayName: 'NameNorwegian';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    summaryText: {
      displayName: 'SummaryText';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Add a new entry to the country-level regional-culture catalog, requiring a source URL that was actually fetched and read, with no fabrication permitted.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3Code: ActionParam.PrimitiveType<'string'>;

    readonly nameNorwegian: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly summaryText?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new entry to the country-level regional-culture catalog, requiring a source URL that was actually fetched and read, with no fabrication permitted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCultureCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCultureCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new entry to the country-level regional-culture catalog, requiring a source URL that was actually fetched and read, with no fabrication permitted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3Code
 * @param {ActionParam.PrimitiveType<"string">} nameNorwegian
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"string">} [summaryText]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestCultureCatalogEntry extends ActionDefinition<ingestCultureCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCultureCatalogEntry';
    description: 'Add a new entry to the country-level regional-culture catalog, requiring a source URL that was actually fetched and read, with no fabrication permitted.';
    displayName: 'Ingest Culture Catalog Entry';
    modifiedEntities: {
      CultureCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCultureCatalogEntry.ParamsDefinition;
    rid: 'ri.action.ingest-culture-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-culture-catalog-entry';

    signatures: ingestCultureCatalogEntry.Signatures;
  };
  apiName: 'ingestCultureCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'ingest-culture-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCultureCatalogEntry: ingestCultureCatalogEntry = {
  apiName: 'ingestCultureCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'ingest-culture-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
