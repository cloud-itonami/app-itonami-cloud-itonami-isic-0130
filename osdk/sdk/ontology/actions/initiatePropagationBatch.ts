import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiatePropagationBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    geneticFidelityScore: {
      displayName: 'GeneticFidelityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    propagationMethod: {
      displayName: 'PropagationMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rootingRatePercent: {
      displayName: 'RootingRatePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sourceMaterialRef: {
      displayName: 'SourceMaterialRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetQuantity: {
      displayName: 'TargetQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Create a new propagation batch from an approved source intake, specifying method parameters and target quantity.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geneticFidelityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly propagationMethod: ActionParam.PrimitiveType<'string'>;

    readonly rootingRatePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly sourceMaterialRef: ActionParam.PrimitiveType<'string'>;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new propagation batch from an approved source intake, specifying method parameters and target quantity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiatePropagationBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiatePropagationBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new propagation batch from an approved source intake, specifying method parameters and target quantity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [geneticFidelityScore]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"string">} propagationMethod
 * @param {ActionParam.PrimitiveType<"double">} [rootingRatePercent]
 * @param {ActionParam.PrimitiveType<"string">} sourceMaterialRef
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"integer">} [targetQuantity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiatePropagationBatch extends ActionDefinition<initiatePropagationBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiatePropagationBatch';
    description: 'Create a new propagation batch from an approved source intake, specifying method parameters and target quantity.';
    displayName: 'Initiate Propagation Batch';
    modifiedEntities: {
      PropagationBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: initiatePropagationBatch.ParamsDefinition;
    rid: 'ri.action.initiate-propagation-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-propagation-batch';

    signatures: initiatePropagationBatch.Signatures;
  };
  apiName: 'initiatePropagationBatch';
  type: 'action';
  unsanitizedApiName: 'initiate-propagation-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiatePropagationBatch: initiatePropagationBatch = {
  apiName: 'initiatePropagationBatch',
  type: 'action',
  unsanitizedApiName: 'initiate-propagation-batch',
  osdkMetadata: $osdkMetadata,
};
