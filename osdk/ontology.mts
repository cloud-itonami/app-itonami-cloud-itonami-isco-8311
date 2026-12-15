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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8311 under ADR-2608130100 and ADR-0093.",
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

export const objCrewRoster = defineObject({
  apiName: "CrewRoster",
  displayName: "Crew Roster",
  pluralDisplayName: "Crew Rosters",
  description: "A depot-level crew roster entry assigning qualified locomotive engine drivers to scheduled service blocks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rosterCode: str(),
    serviceBlockId: str(),
    driverQualificationLevel: int(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRecord = defineObject({
  apiName: "ServiceRecord",
  displayName: "Service Record",
  pluralDisplayName: "Service Records",
  description: "An administrative log entry recording depot service events, duty hours, and handover notes for a locomotive crew shift.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordType: str(),
    loggedAt: ts(),
    dutyHours: dbl(),
    crewMemberCount: int(),
    isFlaggedForReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A depot-issued maintenance coordination order for locomotive servicing, parts, and inspection scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    priorityLevel: int(),
    estimatedDurationHours: dbl(),
    scheduledDate: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governor-gated policy rule that constrains actor actions within the scheduling domain, enforcing the hard block on any locomotive-operation decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyCode: str(),
    enforcementLevel: str(),
    scopeCategory: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepotFacility = defineObject({
  apiName: "DepotFacility",
  displayName: "Depot Facility",
  pluralDisplayName: "Depot Facilitys",
  description: "A physical rail depot or maintenance facility where crew scheduling and locomotive servicing operations are coordinated.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityCode: str(),
    capacityCrewSlots: int(),
    maintenanceBayCount: int(),
    operatingSince: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing actor decisions, governor approvals, and policy evaluations for compliance traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    actionType: str(),
    decisionOutcome: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRosterAssignedToServiceRecord = defineLink({
  apiName: "rosterAssignedToServiceRecord",
  one: {
    object: objCrewRoster,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRecord,
    metadata: {
      apiName: "rosterEntries",
      displayName: "rosterEntries",
      pluralDisplayName: "rosterEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceOrderAtDepot = defineLink({
  apiName: "maintenanceOrderAtDepot",
  one: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "depotFacilities",
      displayName: "depotFacilities",
      pluralDisplayName: "depotFacilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepotFacility,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyConstrainsActor = defineLink({
  apiName: "governorPolicyConstrainsActor",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceRecordLoggedAtDepot = defineLink({
  apiName: "serviceRecordLoggedAtDepot",
  one: {
    object: objServiceRecord,
    metadata: {
      apiName: "depotFacilities",
      displayName: "depotFacilities",
      pluralDisplayName: "depotFacilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepotFacility,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryReferencesMaintenanceOrder = defineLink({
  apiName: "auditEntryReferencesMaintenanceOrder",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateCrewRosterEntry = defineCreateObjectAction({
  objectType: objCrewRoster,
  apiName: "create-crew-roster-entry",
  displayName: "Create Crew Roster Entry",
  description: "Creates a new crew roster entry assigning a qualified driver to a service block, subject to governor policy validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rosterCode: reqStr(),
    serviceBlockId: reqStr(),
    driverQualificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogServiceRecord = defineCreateObjectAction({
  objectType: objServiceRecord,
  apiName: "log-service-record",
  displayName: "Log Service Record",
  description: "Logs an administrative service event including duty hours and handover notes for a crew shift.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    loggedAt: reqTs(),
    dutyHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "issue-maintenance-order",
  displayName: "Issue Maintenance Order",
  description: "Issues a new maintenance coordination order at a depot facility with priority and scheduling parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    priorityLevel: reqInt(),
    estimatedDurationHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "evaluate-governor-policy",
  displayName: "Evaluate Governor Policy",
  description: "Evaluates whether a proposed actor action complies with active governor policies, producing an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyCode: reqStr(),
    enforcementLevel: reqStr(),
    scopeCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "complete-maintenance-order",
  displayName: "Complete Maintenance Order",
  description: "Marks a maintenance order as completed and records actual duration against the estimate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    priorityLevel: reqInt(),
    estimatedDurationHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagServiceRecordForReview = defineCreateObjectAction({
  objectType: objServiceRecord,
  apiName: "flag-service-record-for-review",
  displayName: "Flag Service Record for Review",
  description: "Flags a service record for governor review when anomalies or compliance concerns are detected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordType: reqStr(),
    loggedAt: reqTs(),
    dutyHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
