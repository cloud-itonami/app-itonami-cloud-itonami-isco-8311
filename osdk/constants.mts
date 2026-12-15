export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-831-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.railcrewscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Locomotive Crew Scheduling & Maintenance Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for depot-level administrative scheduling, crew rostering, and maintenance-order coordination under a governor-gated actor for ISCO-08 8311 (Locomotive Engine Drivers), explicitly excluding a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rail-crew-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrewRoster": "entityId",
  "ServiceRecord": "entityId",
  "MaintenanceOrder": "entityId",
  "GovernorPolicy": "entityId",
  "DepotFacility": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-crew-roster-entry": {
    "objectType": "CrewRoster",
    "primaryKey": "entityId"
  },
  "log-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  },
  "issue-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "evaluate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "complete-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "flag-service-record-for-review": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
