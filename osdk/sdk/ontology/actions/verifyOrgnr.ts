import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyOrgnr {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhaseCode: {
      displayName: 'CurrentPhaseCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isOrgnrVerified: {
      displayName: 'IsOrgnrVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orgName: {
      displayName: 'OrgName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orgNumber: {
      displayName: 'OrgNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Verify the Norwegian organization number (orgnr) for a registry record, updating the isOrgnrVerified flag and resolving the orgnr-unverified tax flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhaseCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOrgnrVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orgName: ActionParam.PrimitiveType<'string'>;

    readonly orgNumber: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify the Norwegian organization number (orgnr) for a registry record, updating the isOrgnrVerified flag and resolving the orgnr-unverified tax flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyOrgnr.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyOrgnr.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify the Norwegian organization number (orgnr) for a registry record, updating the isOrgnrVerified flag and resolving the orgnr-unverified tax flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhaseCode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOrgnrVerified]
 * @param {ActionParam.PrimitiveType<"string">} orgName
 * @param {ActionParam.PrimitiveType<"string">} orgNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyOrgnr extends ActionDefinition<verifyOrgnr.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyOrgnr';
    description: 'Verify the Norwegian organization number (orgnr) for a registry record, updating the isOrgnrVerified flag and resolving the orgnr-unverified tax flag.';
    displayName: 'Verify Organization Number';
    modifiedEntities: {
      RegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyOrgnr.ParamsDefinition;
    rid: 'ri.action.verify-orgnr';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-orgnr';

    signatures: verifyOrgnr.Signatures;
  };
  apiName: 'verifyOrgnr';
  type: 'action';
  unsanitizedApiName: 'verify-orgnr';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyOrgnr: verifyOrgnr = {
  apiName: 'verifyOrgnr',
  type: 'action',
  unsanitizedApiName: 'verify-orgnr',
  osdkMetadata: $osdkMetadata,
};
