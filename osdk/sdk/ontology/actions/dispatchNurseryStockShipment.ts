import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchNurseryStockShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    carrierReference: {
      displayName: 'CarrierReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryConfirmed: {
      displayName: 'DeliveryConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    destinationReference: {
      displayName: 'DestinationReference';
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
    hardeningOffVerified: {
      displayName: 'HardeningOffVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shipDate: {
      displayName: 'ShipDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stockQuantity: {
      displayName: 'StockQuantity';
      multiplicity: false;
      nullable: false;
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
   * Create and dispatch an outbound shipment of hardened nursery stock after Governor verification.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly carrierReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly destinationReference: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardeningOffVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shipDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly stockQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and dispatch an outbound shipment of hardened nursery stock after Governor verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchNurseryStockShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchNurseryStockShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and dispatch an outbound shipment of hardened nursery stock after Governor verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} [carrierReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [deliveryConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} destinationReference
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hardeningOffVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} shipDate
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"integer">} stockQuantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchNurseryStockShipment extends ActionDefinition<dispatchNurseryStockShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchNurseryStockShipment';
    description: 'Create and dispatch an outbound shipment of hardened nursery stock after Governor verification.';
    displayName: 'Dispatch Nursery Stock Shipment';
    modifiedEntities: {
      NurseryStockShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchNurseryStockShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-nursery-stock-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-nursery-stock-shipment';

    signatures: dispatchNurseryStockShipment.Signatures;
  };
  apiName: 'dispatchNurseryStockShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-nursery-stock-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchNurseryStockShipment: dispatchNurseryStockShipment = {
  apiName: 'dispatchNurseryStockShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-nursery-stock-shipment',
  osdkMetadata: $osdkMetadata,
};
