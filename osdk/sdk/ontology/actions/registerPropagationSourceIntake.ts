import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPropagationSourceIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    intakeDate: {
      displayName: 'IntakeDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phytosanitaryCertificatePresent: {
      displayName: 'PhytosanitaryCertificatePresent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantityReceived: {
      displayName: 'QuantityReceived';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quarantineRequired: {
      displayName: 'QuarantineRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    supplierReference: {
      displayName: 'SupplierReference';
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
   * Log a new incoming propagation material intake with supplier reference, quantity, and phytosanitary certificate verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly phytosanitaryCertificatePresent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantityReceived: ActionParam.PrimitiveType<'integer'>;

    readonly quarantineRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly supplierReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new incoming propagation material intake with supplier reference, quantity, and phytosanitary certificate verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPropagationSourceIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPropagationSourceIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new incoming propagation material intake with supplier reference, quantity, and phytosanitary certificate verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeDate]
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"boolean">} [phytosanitaryCertificatePresent]
 * @param {ActionParam.PrimitiveType<"integer">} quantityReceived
 * @param {ActionParam.PrimitiveType<"boolean">} [quarantineRequired]
 * @param {ActionParam.PrimitiveType<"string">} supplierReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPropagationSourceIntake extends ActionDefinition<registerPropagationSourceIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPropagationSourceIntake';
    description: 'Log a new incoming propagation material intake with supplier reference, quantity, and phytosanitary certificate verification.';
    displayName: 'Register Propagation Source Intake';
    modifiedEntities: {
      PropagationSourceIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPropagationSourceIntake.ParamsDefinition;
    rid: 'ri.action.register-propagation-source-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-propagation-source-intake';

    signatures: registerPropagationSourceIntake.Signatures;
  };
  apiName: 'registerPropagationSourceIntake';
  type: 'action';
  unsanitizedApiName: 'register-propagation-source-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPropagationSourceIntake: registerPropagationSourceIntake = {
  apiName: 'registerPropagationSourceIntake',
  type: 'action',
  unsanitizedApiName: 'register-propagation-source-intake',
  osdkMetadata: $osdkMetadata,
};
