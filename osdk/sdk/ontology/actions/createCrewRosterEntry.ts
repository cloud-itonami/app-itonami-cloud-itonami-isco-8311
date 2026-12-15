import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createCrewRosterEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    driverQualificationLevel: {
      displayName: 'DriverQualificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rosterCode: {
      displayName: 'RosterCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceBlockId: {
      displayName: 'ServiceBlockId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a new crew roster entry assigning a qualified driver to a service block, subject to governor policy validation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driverQualificationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rosterCode: ActionParam.PrimitiveType<'string'>;

    readonly serviceBlockId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new crew roster entry assigning a qualified driver to a service block, subject to governor policy validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createCrewRosterEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createCrewRosterEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new crew roster entry assigning a qualified driver to a service block, subject to governor policy validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} driverQualificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} rosterCode
 * @param {ActionParam.PrimitiveType<"string">} serviceBlockId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createCrewRosterEntry extends ActionDefinition<createCrewRosterEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createCrewRosterEntry';
    description: 'Creates a new crew roster entry assigning a qualified driver to a service block, subject to governor policy validation.';
    displayName: 'Create Crew Roster Entry';
    modifiedEntities: {
      CrewRoster: {
        created: true;
        modified: false;
      };
    };
    parameters: createCrewRosterEntry.ParamsDefinition;
    rid: 'ri.action.create-crew-roster-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-crew-roster-entry';

    signatures: createCrewRosterEntry.Signatures;
  };
  apiName: 'createCrewRosterEntry';
  type: 'action';
  unsanitizedApiName: 'create-crew-roster-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const createCrewRosterEntry: createCrewRosterEntry = {
  apiName: 'createCrewRosterEntry',
  type: 'action',
  unsanitizedApiName: 'create-crew-roster-entry',
  osdkMetadata: $osdkMetadata,
};
