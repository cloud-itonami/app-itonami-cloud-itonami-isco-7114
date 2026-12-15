import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewSize: {
      displayName: 'CrewSize';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endTime: {
      displayName: 'EndTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduleDate: {
      displayName: 'ScheduleDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    startTime: {
      displayName: 'StartTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Link one or more crew members to a work schedule block, validating availability and certification requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewSize?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduleDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly startTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link one or more crew members to a work schedule block, validating availability and certification requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link one or more crew members to a work schedule block, validating availability and certification requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [crewSize]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endTime
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduleDate
 * @param {ActionParam.PrimitiveType<"timestamp">} startTime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToSchedule extends ActionDefinition<assignCrewToSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToSchedule';
    description: 'Link one or more crew members to a work schedule block, validating availability and certification requirements.';
    displayName: 'Assign Crew to Schedule';
    modifiedEntities: {
      WorkSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToSchedule.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-schedule';

    signatures: assignCrewToSchedule.Signatures;
  };
  apiName: 'assignCrewToSchedule';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToSchedule: assignCrewToSchedule = {
  apiName: 'assignCrewToSchedule',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-schedule',
  osdkMetadata: $osdkMetadata,
};
