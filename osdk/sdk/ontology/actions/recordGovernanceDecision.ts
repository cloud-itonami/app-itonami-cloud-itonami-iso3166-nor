import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernanceDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionCode: {
      displayName: 'DecisionCode';
      multiplicity: false;
      nullable: false;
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
    isAuditLedgerEntry: {
      displayName: 'IsAuditLedgerEntry';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rationaleText: {
      displayName: 'RationaleText';
      multiplicity: false;
      nullable: false;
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
   * Create a governance decision record for a registry entry, writing to the audit ledger and enforcing the no-entity-missing invariant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuditLedgerEntry?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rationaleText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a governance decision record for a registry entry, writing to the audit ledger and enforcing the no-entity-missing invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernanceDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernanceDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a governance decision record for a registry entry, writing to the audit ledger and enforcing the no-entity-missing invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decisionCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuditLedgerEntry]
 * @param {ActionParam.PrimitiveType<"string">} rationaleText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernanceDecision extends ActionDefinition<recordGovernanceDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernanceDecision';
    description: 'Create a governance decision record for a registry entry, writing to the audit ledger and enforcing the no-entity-missing invariant.';
    displayName: 'Record Governance Decision';
    modifiedEntities: {
      GovernanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernanceDecision.ParamsDefinition;
    rid: 'ri.action.record-governance-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governance-decision';

    signatures: recordGovernanceDecision.Signatures;
  };
  apiName: 'recordGovernanceDecision';
  type: 'action';
  unsanitizedApiName: 'record-governance-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernanceDecision: recordGovernanceDecision = {
  apiName: 'recordGovernanceDecision',
  type: 'action',
  unsanitizedApiName: 'record-governance-decision',
  osdkMetadata: $osdkMetadata,
};
