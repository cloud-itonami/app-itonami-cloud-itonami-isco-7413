export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7413" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-741-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.electricallinecrewdispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7413" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electrical Line Installation & Repair Crew Dispatch Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating crew dispatch scheduling, service-record logging, safety-concern flagging, and line/pole-materials order coordination for ISCO-08 7413 electrical line installers and repairer" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/electrical-line-crew-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewDispatchRecord": "entityId",
  "FieldCrew": "entityId",
  "ServiceRecord": "entityId",
  "SafetyConcernFlag": "entityId",
  "MaterialsOrder": "entityId",
  "GovernorDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-dispatch": {
    "objectType": "CrewDispatchRecord",
    "primaryKey": "entityId"
  },
  "log-service-completion": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  },
  "fulfill-materials-order": {
    "objectType": "MaterialsOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
