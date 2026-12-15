export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7114" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-711-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.concretecrewcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7114" as const;
export const ONTOLOGY_DISPLAY_NAME = "Concrete Crew Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for independent concrete-crew job-site scheduling, logistics coordination, safety-concern surfacing, and supply-order management under ISCO-08 7114." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/concrete-crew-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JobSite": "entityId",
  "CrewMember": "entityId",
  "WorkSchedule": "entityId",
  "SafetyConcern": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-job-site": {
    "objectType": "JobSite",
    "primaryKey": "entityId"
  },
  "assign-crew-to-schedule": {
    "objectType": "WorkSchedule",
    "primaryKey": "entityId"
  },
  "surface-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
