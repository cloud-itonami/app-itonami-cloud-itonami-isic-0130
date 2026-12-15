import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PropagationBatch } from './PropagationBatch.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace NurseryStockShipment {
  export type PropertyKeys =
    | 'batchId'
    | 'carrierReference'
    | 'createdAt'
    | 'deliveryConfirmed'
    | 'destinationReference'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hardeningOffVerified'
    | 'shipDate'
    | 'shipmentId'
    | 'stockQuantity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceBatch: $SingleLinkAccessor<PropagationBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CarrierReference'
     */
    readonly carrierReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryConfirmed'
     */
    readonly deliveryConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationReference'
     */
    readonly destinationReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HardeningOffVerified'
     */
    readonly hardeningOffVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipDate'
     */
    readonly shipDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipmentId'
     */
    readonly shipmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StockQuantity'
     */
    readonly stockQuantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NurseryStockShipment, NurseryStockShipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NurseryStockShipment.Props = keyof NurseryStockShipment.Props,
  > = $Osdk.Instance<NurseryStockShipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NurseryStockShipment.Props = keyof NurseryStockShipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NurseryStockShipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NurseryStockShipment';
  primaryKeyApiName: 'shipmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NurseryStockShipment.ObjectSet;
    props: NurseryStockShipment.Props;
    linksType: NurseryStockShipment.Links;
    strictProps: NurseryStockShipment.StrictProps;
    requiredProps: 'shipmentId';
    apiName: 'NurseryStockShipment';
    description: 'Logistics record for outbound shipment of established nursery stock to buyers or transplant sites.';
    displayName: 'Nursery Stock Shipment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceBatch: $ObjectMetadata.Link<PropagationBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shipmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CarrierReference'
       */
      carrierReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryConfirmed'
       */
      deliveryConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationReference'
       */
      destinationReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HardeningOffVerified'
       */
      hardeningOffVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipDate'
       */
      shipDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipmentId'
       */
      shipmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StockQuantity'
       */
      stockQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.NurseryStockShipment';
    status: 'ACTIVE';
    titleProperty: 'shipmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const NurseryStockShipment = {
  type: 'object',
  apiName: 'NurseryStockShipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shipmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NurseryStockShipment',
  },
} satisfies NurseryStockShipment & { internalDoNotUseMetadata: { rid: string } } as NurseryStockShipment;
