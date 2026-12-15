import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchCode: {
      displayName: 'DispatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    jobType: {
      displayName: 'JobType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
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
    voltageClass: {
      displayName: 'VoltageClass';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Assigns an available field crew to a dispatch record, validating certification level and availability.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobType?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voltageClass?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns an available field crew to a dispatch record, validating certification level and availability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns an available field crew to a dispatch record, validating certification level and availability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispatchCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [jobType]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [voltageClass]
 */
export interface assignCrewToDispatch extends ActionDefinition<assignCrewToDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToDispatch';
    description: 'Assigns an available field crew to a dispatch record, validating certification level and availability.';
    displayName: 'Assign Crew to Dispatch';
    modifiedEntities: {
      CrewDispatchRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToDispatch.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-dispatch';

    signatures: assignCrewToDispatch.Signatures;
  };
  apiName: 'assignCrewToDispatch';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToDispatch: assignCrewToDispatch = {
  apiName: 'assignCrewToDispatch',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-dispatch',
  osdkMetadata: $osdkMetadata,
};
