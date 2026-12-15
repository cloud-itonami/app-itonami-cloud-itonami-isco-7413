import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logServiceCompletion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completionTimestamp: {
      displayName: 'CompletionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialsUsed: {
      displayName: 'MaterialsUsed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceLog: {
      displayName: 'ServiceLog';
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
    workDurationMinutes: {
      displayName: 'WorkDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Records the completion of a dispatched job, capturing work duration, materials used, and verification status.
   */
  export interface Params {
    readonly completionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialsUsed: ActionParam.PrimitiveType<'string'>;

    readonly serviceLog: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workDurationMinutes: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completion of a dispatched job, capturing work duration, materials used, and verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logServiceCompletion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logServiceCompletion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completion of a dispatched job, capturing work duration, materials used, and verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} materialsUsed
 * @param {ActionParam.PrimitiveType<"string">} serviceLog
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} workDurationMinutes
 */
export interface logServiceCompletion extends ActionDefinition<logServiceCompletion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logServiceCompletion';
    description: 'Records the completion of a dispatched job, capturing work duration, materials used, and verification status.';
    displayName: 'Log Service Completion';
    modifiedEntities: {
      ServiceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logServiceCompletion.ParamsDefinition;
    rid: 'ri.action.log-service-completion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-service-completion';

    signatures: logServiceCompletion.Signatures;
  };
  apiName: 'logServiceCompletion';
  type: 'action';
  unsanitizedApiName: 'log-service-completion';
  osdkMetadata: typeof $osdkMetadata;
}

export const logServiceCompletion: logServiceCompletion = {
  apiName: 'logServiceCompletion',
  type: 'action',
  unsanitizedApiName: 'log-service-completion',
  osdkMetadata: $osdkMetadata,
};
