export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0130" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-013-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.plantpropagationnurseryops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0130" as const;
export const ONTOLOGY_DISPLAY_NAME = "Plant Propagation Nursery Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of plant-propagation-nursery operations from source intake through propagation, rooting, hardening-off, inspection, and nursery-stock shipment logistics" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/plant-propagation-nursery-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PropagationBatch": "batchId",
  "NurseryZone": "zoneId",
  "PropagationSourceIntake": "intakeId",
  "NurseryStockShipment": "shipmentId",
  "PropagationPhaseRecord": "phaseRecordId",
  "PhytosanitaryInspection": "inspectionId"
} as const;
export const ACTION_BINDINGS = {
  "register-propagation-source-intake": {
    "objectType": "PropagationSourceIntake",
    "primaryKey": "intakeId"
  },
  "initiate-propagation-batch": {
    "objectType": "PropagationBatch",
    "primaryKey": "batchId"
  },
  "advance-propagation-phase": {
    "objectType": "PropagationPhaseRecord",
    "primaryKey": "phaseRecordId"
  },
  "schedule-phytosanitary-inspection": {
    "objectType": "PhytosanitaryInspection",
    "primaryKey": "inspectionId"
  },
  "dispatch-nursery-stock-shipment": {
    "objectType": "NurseryStockShipment",
    "primaryKey": "shipmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
