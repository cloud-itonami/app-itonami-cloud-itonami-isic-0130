import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0130 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPropagationBatch = defineObject({
  apiName: "PropagationBatch",
  displayName: "Propagation Batch",
  pluralDisplayName: "Propagation Batchs",
  description: "A logged batch of plant propagation activity (cuttings, grafting, tissue culture, or seed sowing) with method parameters and results.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    propagationMethod: str(),
    sourceMaterialRef: str(),
    startDate: ts(),
    targetQuantity: int(),
    rootingRatePercent: dbl(),
    geneticFidelityScore: dbl(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNurseryZone = defineObject({
  apiName: "NurseryZone",
  displayName: "Nursery Zone",
  pluralDisplayName: "Nursery Zones",
  description: "A physical or logical zone within the nursery facility designated for a specific propagation stage or plant type.",
  primaryKeyPropertyApiName: "zoneId",
  titlePropertyApiName: "zoneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    zoneId: str(),
    zoneName: str(),
    capacityUnits: int(),
    currentOccupancy: int(),
    climateControlled: bool(),
    lastInspectionDate: ts(),
    complianceStatus: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPropagationSourceIntake = defineObject({
  apiName: "PropagationSourceIntake",
  displayName: "Propagation Source Intake",
  pluralDisplayName: "Propagation Source Intakes",
  description: "Record of incoming plant propagation material (cuttings, scion wood, seed, tissue-culture explants) received at the nursery.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    supplierReference: str(),
    materialType: str(),
    quantityReceived: int(),
    intakeDate: ts(),
    phytosanitaryCertificatePresent: bool(),
    quarantineRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNurseryStockShipment = defineObject({
  apiName: "NurseryStockShipment",
  displayName: "Nursery Stock Shipment",
  pluralDisplayName: "Nursery Stock Shipments",
  description: "Logistics record for outbound shipment of established nursery stock to buyers or transplant sites.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationReference: str(),
    stockQuantity: int(),
    shipDate: ts(),
    hardeningOffVerified: bool(),
    carrierReference: str(),
    deliveryConfirmed: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPropagationPhaseRecord = defineObject({
  apiName: "PropagationPhaseRecord",
  displayName: "Propagation Phase Record",
  pluralDisplayName: "Propagation Phase Records",
  description: "A record tracking a specific phase (rooting, establishment, hardening-off) within a propagation batch lifecycle.",
  primaryKeyPropertyApiName: "phaseRecordId",
  titlePropertyApiName: "phaseRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseRecordId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    successRatePercent: dbl(),
    governorApproved: bool(),
    auditLedgerEntryRef: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhytosanitaryInspection = defineObject({
  apiName: "PhytosanitaryInspection",
  displayName: "Phytosanitary Inspection",
  pluralDisplayName: "Phytosanitary Inspections",
  description: "Record of a phytosanitary or genetic-fidelity inspection performed on nursery stock or propagation material.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    inspectorReference: str(),
    inspectionType: str(),
    inspectionDate: ts(),
    passRatePercent: dbl(),
    findingsSummary: str(),
    nonConformanceFlag: bool(),
    zoneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsPhase = defineLink({
  apiName: "batchContainsPhase",
  one: {
    object: objPropagationBatch,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPropagationPhaseRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkIntakeFeedsBatch = defineLink({
  apiName: "intakeFeedsBatch",
  one: {
    object: objPropagationSourceIntake,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPropagationBatch,
    metadata: {
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkBatchAssignedToZone = defineLink({
  apiName: "batchAssignedToZone",
  one: {
    object: objPropagationBatch,
    metadata: {
      apiName: "zones",
      displayName: "zones",
      pluralDisplayName: "zones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNurseryZone,
    metadata: {
      apiName: "assignedBatch",
      displayName: "assignedBatch",
      pluralDisplayName: "assignedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchShippedAsStock = defineLink({
  apiName: "batchShippedAsStock",
  one: {
    object: objPropagationBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNurseryStockShipment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkZoneInspectedBy = defineLink({
  apiName: "zoneInspectedBy",
  one: {
    object: objNurseryZone,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhytosanitaryInspection,
    metadata: {
      apiName: "inspectedZone",
      displayName: "inspectedZone",
      pluralDisplayName: "inspectedZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "zoneId",
});

export const actionRegisterPropagationSourceIntake = defineCreateObjectAction({
  objectType: objPropagationSourceIntake,
  apiName: "register-propagation-source-intake",
  displayName: "Register Propagation Source Intake",
  description: "Log a new incoming propagation material intake with supplier reference, quantity, and phytosanitary certificate verification.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    supplierReference: reqStr(),
    materialType: reqStr(),
    quantityReceived: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiatePropagationBatch = defineCreateObjectAction({
  objectType: objPropagationBatch,
  apiName: "initiate-propagation-batch",
  displayName: "Initiate Propagation Batch",
  description: "Create a new propagation batch from an approved source intake, specifying method parameters and target quantity.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    propagationMethod: reqStr(),
    sourceMaterialRef: reqStr(),
    startDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePropagationPhase = defineCreateObjectAction({
  objectType: objPropagationPhaseRecord,
  apiName: "advance-propagation-phase",
  displayName: "Advance Propagation Phase",
  description: "Record phase completion with success rate and request Governor approval for the next lifecycle stage.",
  status: "active",
  parameterConfiguration: {
    phaseRecordId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePhytosanitaryInspection = defineCreateObjectAction({
  objectType: objPhytosanitaryInspection,
  apiName: "schedule-phytosanitary-inspection",
  displayName: "Schedule Phytosanitary Inspection",
  description: "Schedule a phytosanitary or genetic-fidelity inspection for a nursery zone or batch.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    inspectorReference: reqStr(),
    inspectionType: reqStr(),
    inspectionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchNurseryStockShipment = defineCreateObjectAction({
  objectType: objNurseryStockShipment,
  apiName: "dispatch-nursery-stock-shipment",
  displayName: "Dispatch Nursery Stock Shipment",
  description: "Create and dispatch an outbound shipment of hardened nursery stock after Governor verification.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationReference: reqStr(),
    stockQuantity: reqInt(),
    shipDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
