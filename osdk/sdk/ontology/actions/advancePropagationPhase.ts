import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advancePropagationPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEntryRef: {
      displayName: 'AuditLedgerEntryRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseRecordId: {
      displayName: 'PhaseRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    successRatePercent: {
      displayName: 'SuccessRatePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Record phase completion with success rate and request Governor approval for the next lifecycle stage.
   */
  export interface Params {
    readonly auditLedgerEntryRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseRecordId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly successRatePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record phase completion with success rate and request Governor approval for the next lifecycle stage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advancePropagationPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advancePropagationPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record phase completion with success rate and request Governor approval for the next lifecycle stage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerEntryRef]
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"string">} phaseRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"double">} [successRatePercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advancePropagationPhase extends ActionDefinition<advancePropagationPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advancePropagationPhase';
    description: 'Record phase completion with success rate and request Governor approval for the next lifecycle stage.';
    displayName: 'Advance Propagation Phase';
    modifiedEntities: {
      PropagationPhaseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: advancePropagationPhase.ParamsDefinition;
    rid: 'ri.action.advance-propagation-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-propagation-phase';

    signatures: advancePropagationPhase.Signatures;
  };
  apiName: 'advancePropagationPhase';
  type: 'action';
  unsanitizedApiName: 'advance-propagation-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advancePropagationPhase: advancePropagationPhase = {
  apiName: 'advancePropagationPhase',
  type: 'action',
  unsanitizedApiName: 'advance-propagation-phase',
  osdkMetadata: $osdkMetadata,
};
