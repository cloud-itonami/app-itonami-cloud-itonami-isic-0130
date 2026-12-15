import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PropagationPhaseRecord } from './PropagationPhaseRecord.js';
import type { PropagationSourceIntake } from './PropagationSourceIntake.js';
import type { NurseryZone } from './NurseryZone.js';
import type { NurseryStockShipment } from './NurseryStockShipment.js';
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

export namespace PropagationBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'geneticFidelityScore'
    | 'governanceStatus'
    | 'intakeId'
    | 'propagationMethod'
    | 'rootingRatePercent'
    | 'sourceMaterialRef'
    | 'startDate'
    | 'targetQuantity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly phaseRecords: PropagationPhaseRecord.ObjectSet;
    readonly shipments: NurseryStockShipment.ObjectSet;
    readonly sourceIntake: $SingleLinkAccessor<PropagationSourceIntake>;
    readonly zones: NurseryZone.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GeneticFidelityScore'
     */
    readonly geneticFidelityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PropagationMethod'
     */
    readonly propagationMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RootingRatePercent'
     */
    readonly rootingRatePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceMaterialRef'
     */
    readonly sourceMaterialRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartDate'
     */
    readonly startDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetQuantity'
     */
    readonly targetQuantity: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PropagationBatch, PropagationBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PropagationBatch.Props = keyof PropagationBatch.Props,
  > = $Osdk.Instance<PropagationBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PropagationBatch.Props = keyof PropagationBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PropagationBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PropagationBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PropagationBatch.ObjectSet;
    props: PropagationBatch.Props;
    linksType: PropagationBatch.Links;
    strictProps: PropagationBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'PropagationBatch';
    description: 'A logged batch of plant propagation activity (cuttings, grafting, tissue culture, or seed sowing) with method parameters and results.';
    displayName: 'Propagation Batch';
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
      phaseRecords: $ObjectMetadata.Link<PropagationPhaseRecord, true>;
      shipments: $ObjectMetadata.Link<NurseryStockShipment, true>;
      sourceIntake: $ObjectMetadata.Link<PropagationSourceIntake, false>;
      zones: $ObjectMetadata.Link<NurseryZone, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GeneticFidelityScore'
       */
      geneticFidelityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PropagationMethod'
       */
      propagationMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RootingRatePercent'
       */
      rootingRatePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceMaterialRef'
       */
      sourceMaterialRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartDate'
       */
      startDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetQuantity'
       */
      targetQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.PropagationBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const PropagationBatch = {
  type: 'object',
  apiName: 'PropagationBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PropagationBatch',
  },
} satisfies PropagationBatch & { internalDoNotUseMetadata: { rid: string } } as PropagationBatch;
