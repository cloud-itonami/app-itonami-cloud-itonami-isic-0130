import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace schedulePhytosanitaryInspection {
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
    findingsSummary: {
      displayName: 'FindingsSummary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectorReference: {
      displayName: 'InspectorReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nonConformanceFlag: {
      displayName: 'NonConformanceFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passRatePercent: {
      displayName: 'PassRatePercent';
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
    zoneId: {
      displayName: 'ZoneId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Schedule a phytosanitary or genetic-fidelity inspection for a nursery zone or batch.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly inspectorReference: ActionParam.PrimitiveType<'string'>;

    readonly nonConformanceFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passRatePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule a phytosanitary or genetic-fidelity inspection for a nursery zone or batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: schedulePhytosanitaryInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<schedulePhytosanitaryInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule a phytosanitary or genetic-fidelity inspection for a nursery zone or batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findingsSummary]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionDate
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"string">} inspectorReference
 * @param {ActionParam.PrimitiveType<"boolean">} [nonConformanceFlag]
 * @param {ActionParam.PrimitiveType<"double">} [passRatePercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [zoneId]
 */
export interface schedulePhytosanitaryInspection extends ActionDefinition<schedulePhytosanitaryInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'schedulePhytosanitaryInspection';
    description: 'Schedule a phytosanitary or genetic-fidelity inspection for a nursery zone or batch.';
    displayName: 'Schedule Phytosanitary Inspection';
    modifiedEntities: {
      PhytosanitaryInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: schedulePhytosanitaryInspection.ParamsDefinition;
    rid: 'ri.action.schedule-phytosanitary-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-phytosanitary-inspection';

    signatures: schedulePhytosanitaryInspection.Signatures;
  };
  apiName: 'schedulePhytosanitaryInspection';
  type: 'action';
  unsanitizedApiName: 'schedule-phytosanitary-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const schedulePhytosanitaryInspection: schedulePhytosanitaryInspection = {
  apiName: 'schedulePhytosanitaryInspection',
  type: 'action',
  unsanitizedApiName: 'schedule-phytosanitary-inspection',
  osdkMetadata: $osdkMetadata,
};
