import {
  ControllerType,
  DeviceIdentifier,
  DeviceType,
  Permission,
  SafetySettingRule,
} from '@panel/types';
import { z } from 'zod';

/* 
#################
##    Types    ##
#################
*/

export type GetInfoResponse = z.infer<typeof getInfoResponseSchema>['result'];
export type EnititesInfo = GetInfoResponse['entitiesInfo'];
export type EntityInfo = EnititesInfo[keyof EnititesInfo];
export type EntityPermissions = GetInfoResponse['entityPermissions'];
export type EntityPermission = EntityPermissions[keyof EntityPermissions];

/* 
#################
##   Schemas   ##
#################
*/

const NormalDeviceInfo = z.object({
  name: z.string(),
  identifier: z.nativeEnum(DeviceIdentifier),
  type: z.literal(DeviceType.NORMAL),
});

const SirenDeviceInfo = z.object({
  name: z.string(),
  identifier: z.nativeEnum(DeviceIdentifier),
  type: z.literal(DeviceType.SIREN),
});

const DimmerDeviceInfo = z.object({
  name: z.string(),
  identifier: z.nativeEnum(DeviceIdentifier),
  type: z.literal(DeviceType.NORMAL_DIMMER),
});

const MultiStatePercentageDeviceInfo = z.object({
  name: z.string(),
  identifier: z.nativeEnum(DeviceIdentifier),
  type: z.union([
    z.literal(DeviceType.TWO_STATE_PERCENTAGE),
    z.literal(DeviceType.THREE_STATE_PERCENTAGE),
  ]),
});

const PakranDeviceInfo = z.object({
  name: z.string(),
  identifier: z.nativeEnum(DeviceIdentifier),
  type: z.literal(DeviceType.PAKRAN),
});

const GustWindoSetting = z.object({
  name: z.string(),
  type: z.literal(SafetySettingRule.GUST_WINDOW),
  definition: z.object({ deviceIds: z.array(z.number()) }),
});

const GustFanSetting = z.object({
  name: z.string(),
  type: z.literal(SafetySettingRule.GUST_FAN),
  definition: z.object({ deviceIds: z.array(z.number()) }),
});

const entitiesInfoSchema = z.record(
  z.object({
    name: z.string(),
    type: z.number(), // TODO : Must use enum
    sensors: z.record(
      z.object({
        name: z.string(),
        type: z.number(), // TODO : Must use enum
        hostNodeId: z.number(),
        dataCategories: z.array(z.number()),
      }),
    ),
    devices: z.record(
      z.union([
        NormalDeviceInfo,
        SirenDeviceInfo,
        DimmerDeviceInfo,
        MultiStatePercentageDeviceInfo,
        PakranDeviceInfo,
      ]),
    ),
    rules: z.record(z.union([GustWindoSetting, GustFanSetting])),
    controllerUnits: z.record(
      z.object({
        name: z.string(),
        type: z.union([
          z.literal(ControllerType.CLIMATE),
          z.literal(ControllerType.IRRIGATION),
        ]),
      }),
    ),
    nodes: z.record(
      z.object({
        name: z.string(),
        type: z.number(),
      }),
    ),
  }),
);

const ReadSensorPermission = z.object({
  dataCategories: z.array(z.number()).or(z.array(z.never())),
});

const ReadDeviceState = z.object({
  deviceIdentifiers: z.array(z.number()).or(z.array(z.never())),
});

const RunDeviceCommand = z.object({
  deviceIdentifiers: z.array(z.number()).or(z.array(z.never())),
});

const ReadControllerPlan = z.object({
  controllerTypes: z.array(z.number()).or(z.array(z.never())),
});

const SetControllerPlan = z.object({
  controllerTypes: z.array(z.number()).or(z.array(z.never())),
});

const entityPermisionSchema = z.record(
  z.object({
    // Sensor Permissions
    [Permission.READ_SENSOR_DATA as Permission.READ_SENSOR_DATA]:
      ReadSensorPermission.optional(),

    // Device Permissions
    [Permission.READ_DEVICE_STATE as Permission.READ_DEVICE_STATE]:
      ReadDeviceState.optional(),
    [Permission.RUN_DEVICE_COMMAND as Permission.RUN_DEVICE_COMMAND]:
      RunDeviceCommand.optional(),
    [Permission.READ_DEVICE_HISTORY as Permission.READ_DEVICE_HISTORY]: z
      .any()
      .optional(),

    // Controller Permissions
    [Permission.READ_CONTROLLER_PLAN as Permission.READ_CONTROLLER_PLAN]:
      ReadControllerPlan.optional(),
    [Permission.SET_CONTROLLER_PLAN as Permission.SET_CONTROLLER_PLAN]:
      SetControllerPlan.optional(),

    // Alarm Permissions
    [Permission.MANAGE_SENSOR_ALARM as Permission.MANAGE_SENSOR_ALARM]: z
      .any()
      .optional(),
    [Permission.MANAGE_SYSTEM_ALARM as Permission.MANAGE_SYSTEM_ALARM]: z
      .any()
      .optional(),

    // Entity Permissions
    [Permission.MANAGE_ENTITY_SETTINGS as Permission.MANAGE_ENTITY_SETTINGS]: z
      .any()
      .optional(),
    [Permission.MANAGE_ENTITY_RULES as Permission.MANAGE_ENTITY_RULES]: z
      .any()
      .optional(),
  }),
);

export const getInfoResponseSchema = z.object({
  result: z.object({
    entitiesInfo: entitiesInfoSchema,
    entityPermissions: entityPermisionSchema,
  }),
});
