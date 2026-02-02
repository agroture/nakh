/* 
###########################
##      Common Enums     ##
###########################
*/

export enum Permission {
  ADMINISTRATOR = 0,
  READ_SENSOR_DATA = 1,
  READ_DEVICE_STATE = 11,
  RUN_DEVICE_COMMAND = 12,
  READ_DEVICE_HISTORY = 13,
  READ_CONTROLLER_PLAN = 21,
  SET_CONTROLLER_PLAN = 22,
  MANAGE_SENSOR_ALARM = 31,
  MANAGE_SYSTEM_ALARM = 32,
  MANAGE_ENTITY_SETTINGS = 41,
  MANAGE_ENTITY_RULES = 51,
}

export enum MCU_CommandStage {
  SUBMITTED = 0,
  NOT_CONNECTED,
  SENT,
  DELIVERED,
  COMPLETED,
  FAILED,
}

export enum SensorDataCategory {
  //------------- Climate parameters -------------
  INDOOR_TEMP = 0,
  OUTDOOR_TEMP,
  INDOOR_HUM,
  OUTDOOR_HUM,
  INDOOR_LIGHT,
  OUTDOOR_LIGHT,
  INDOOR_PAR,
  OUTDOOR_PAR,
  INDOOR_WET_BULB_TEMP,
  OUTDOOR_WET_BULB_TEMP,
  INDOOR_DRY_BULB_TEMP,
  OUTDOOR_DRY_BULB_TEMP,
  INDOOR_WIND_SPEED,
  OUTDOOR_WIND_SPEED,
  INDOOR_WIND_DIRECTION,
  OUTDOOR_WIND_DIRECTION,
  PRECIPITATION_PRESENCE,
  PRECIPITATION_AMOUNT,
  //------------- Climate parameters -------------

  //------------- Gasses -------------
  INDOOR_CO2 = 40,
  OUTDOOR_CO2,
  INDOOR_CO,
  OUTDOOR_CO,
  INDOOR_VOC,
  OUTDOOR_VOC,
  INDOOR_AQI,
  OUTDOOR_AQI,
  //------------- Gasses -------------

  //------------- Soil parameters -------------
  SOIL_TEMP = 60,
  SOIL_HUM,
  SOIL_PH,
  SOIL_EC,
  SOIL_TENSION,
  //------------- Soil parameters -------------

  //------------- Irrigation parameters -------------
  WATER_TEMP = 80,
  WATER_PH,
  WATER_EC,
  WATER_DO,
  WATER_FLOW,
  WATER_LEVEL,
  //------------- Irrigation parameters -------------

  // ------------- Leaf parameters -------------
  LEAF_TEMP = 110,
  LEAF_HUM,
  LEAF_COLOR,
  LEAF_EVAPORATION,
  LEAF_VPD,
  // ------------- Leaf parameters -------------

  // ------------- Supervision parameters -------------
  SUP_PAD_TEMP = 220,
  SUP_HEATER_TEMP,
  // ------------- Supervision parameters -------------

  // -------------  Front-End specific parameters -------------
  UV_INDEX = 1000,
  // -------------  Front-End specific parameters -------------
}

export const DataTypeUnit: Record<SensorDataCategory, string> = {
  // ------------ Cliamte Data Categeory ----------------
  [SensorDataCategory.INDOOR_TEMP]: '℃',
  [SensorDataCategory.OUTDOOR_TEMP]: '℃',
  [SensorDataCategory.INDOOR_HUM]: '%',
  [SensorDataCategory.OUTDOOR_HUM]: '%',
  [SensorDataCategory.INDOOR_LIGHT]: 'lux',
  [SensorDataCategory.OUTDOOR_LIGHT]: 'lux',
  [SensorDataCategory.INDOOR_PAR]: 'μmol/sm²',
  [SensorDataCategory.OUTDOOR_PAR]: 'μs/sm²',
  [SensorDataCategory.INDOOR_WET_BULB_TEMP]: '℃',
  [SensorDataCategory.OUTDOOR_WET_BULB_TEMP]: '℃',
  [SensorDataCategory.INDOOR_DRY_BULB_TEMP]: '℃',
  [SensorDataCategory.OUTDOOR_DRY_BULB_TEMP]: '℃',
  [SensorDataCategory.INDOOR_WIND_SPEED]: 'Km/h',
  [SensorDataCategory.OUTDOOR_WIND_SPEED]: 'Km/h',
  [SensorDataCategory.INDOOR_WIND_DIRECTION]: '°',
  [SensorDataCategory.OUTDOOR_WIND_DIRECTION]: '°',
  [SensorDataCategory.PRECIPITATION_PRESENCE]: '%',
  [SensorDataCategory.PRECIPITATION_AMOUNT]: 'mm',
  // ------------ Cliamte Data Categeory ----------------

  // ------------ Gases ----------------
  [SensorDataCategory.INDOOR_CO2]: 'pmm',
  [SensorDataCategory.OUTDOOR_CO2]: 'ppm',
  [SensorDataCategory.INDOOR_CO]: 'ppm',
  [SensorDataCategory.OUTDOOR_CO]: 'ppm',
  [SensorDataCategory.INDOOR_VOC]: 'ppm',
  [SensorDataCategory.OUTDOOR_VOC]: 'ppm',
  [SensorDataCategory.INDOOR_AQI]: '',
  [SensorDataCategory.OUTDOOR_AQI]: '',
  // ------------ Gases ----------------

  // ------------- Soil -------------
  [SensorDataCategory.SOIL_TEMP]: '℃',
  [SensorDataCategory.SOIL_HUM]: '%',
  [SensorDataCategory.SOIL_PH]: '',
  [SensorDataCategory.SOIL_EC]: 'μs/cm',
  [SensorDataCategory.SOIL_TENSION]: 'KPa',
  // ------------- Soil -------------

  //------------- Irrigation parameters -------------
  [SensorDataCategory.WATER_TEMP]: '℃',
  [SensorDataCategory.WATER_PH]: '',
  [SensorDataCategory.WATER_EC]: 'μs/cm',
  [SensorDataCategory.WATER_DO]: 'ppm',
  [SensorDataCategory.WATER_FLOW]: 'L/min',
  [SensorDataCategory.WATER_LEVEL]: 'm',
  //------------- Irrigation parameters -------------

  // ------------- Leaf parameters -------------
  [SensorDataCategory.LEAF_TEMP]: '℃',
  [SensorDataCategory.LEAF_HUM]: '%',
  [SensorDataCategory.LEAF_COLOR]: '',
  [SensorDataCategory.LEAF_EVAPORATION]: 'mm',
  [SensorDataCategory.LEAF_VPD]: 'KPa',
  // ------------- Leaf parameters -------------

  // ------------- Supervision parameters -------------
  [SensorDataCategory.SUP_PAD_TEMP]: '℃',
  [SensorDataCategory.SUP_HEATER_TEMP]: '℃',
  // ------------- Supervision parameters -------------

  // -------------  Front-End specific parameters -------------
  [SensorDataCategory.UV_INDEX]: '',
  // -------------  Front-End specific parameters -------------
};

export const SuggestedYAxisBoundaries: Record<
  SensorDataCategory,
  [number, number]
> = {
  // ------------ Cliamte Data Categeory ----------------
  [SensorDataCategory.INDOOR_TEMP]: [0, 40],
  [SensorDataCategory.OUTDOOR_TEMP]: [0, 40],
  [SensorDataCategory.INDOOR_HUM]: [0, 100],
  [SensorDataCategory.OUTDOOR_HUM]: [0, 100],
  [SensorDataCategory.INDOOR_LIGHT]: [0, 60], // Klux
  [SensorDataCategory.OUTDOOR_LIGHT]: [0, 60], // Klux
  [SensorDataCategory.INDOOR_PAR]: [0, 600], // Klux
  [SensorDataCategory.OUTDOOR_PAR]: [0, 600], // Klux
  [SensorDataCategory.INDOOR_WET_BULB_TEMP]: [0, 40],
  [SensorDataCategory.OUTDOOR_WET_BULB_TEMP]: [0, 40],
  [SensorDataCategory.INDOOR_DRY_BULB_TEMP]: [0, 40],
  [SensorDataCategory.OUTDOOR_DRY_BULB_TEMP]: [0, 40],
  [SensorDataCategory.INDOOR_WIND_SPEED]: [0, 30],
  [SensorDataCategory.OUTDOOR_WIND_SPEED]: [0, 30],
  [SensorDataCategory.INDOOR_WIND_DIRECTION]: [0, 360], // Must Change to A direction like "SW","N","S",...
  [SensorDataCategory.OUTDOOR_WIND_DIRECTION]: [0, 360], // Must Change to A direction like "SW","N","S",...
  [SensorDataCategory.PRECIPITATION_PRESENCE]: [0, 100], // No Chart
  [SensorDataCategory.PRECIPITATION_AMOUNT]: [0, 20],
  // ------------ Cliamte Data Categeory ----------------

  // ------------ Gases ----------------
  [SensorDataCategory.INDOOR_CO]: [0, 50],
  [SensorDataCategory.OUTDOOR_CO]: [0, 50],
  [SensorDataCategory.INDOOR_CO2]: [0, 800],
  [SensorDataCategory.OUTDOOR_CO2]: [0, 800],
  [SensorDataCategory.INDOOR_VOC]: [0, 200],
  [SensorDataCategory.OUTDOOR_VOC]: [0, 200],
  [SensorDataCategory.INDOOR_AQI]: [0, 200],
  [SensorDataCategory.OUTDOOR_AQI]: [0, 200],
  // ------------ Gases ----------------

  // ------------- Soil -------------
  [SensorDataCategory.SOIL_TEMP]: [0, 40],
  [SensorDataCategory.SOIL_HUM]: [0, 100],
  [SensorDataCategory.SOIL_PH]: [0, 14],
  [SensorDataCategory.SOIL_EC]: [0, 4000],
  [SensorDataCategory.SOIL_TENSION]: [-100, 0],
  // ------------- Soil -------------

  //------------- Irrigation parameters -------------
  [SensorDataCategory.WATER_TEMP]: [0, 40],
  [SensorDataCategory.WATER_PH]: [0, 14],
  [SensorDataCategory.WATER_EC]: [0, 4000],
  [SensorDataCategory.WATER_DO]: [0, 100],
  [SensorDataCategory.WATER_FLOW]: [0, 100],
  [SensorDataCategory.WATER_LEVEL]: [0, 100],
  //------------- Irrigation parameters -------------

  // ------------- Leaf parameters -------------
  [SensorDataCategory.LEAF_TEMP]: [0, 40],
  [SensorDataCategory.LEAF_HUM]: [0, 100],
  [SensorDataCategory.LEAF_COLOR]: [0, 10],
  [SensorDataCategory.LEAF_EVAPORATION]: [0, 100], // AHM CHECK
  [SensorDataCategory.LEAF_VPD]: [0, 4],
  // ------------- Leaf parameters -------------

  // ------------- Supervision parameters -------------
  [SensorDataCategory.SUP_PAD_TEMP]: [0, 40],
  [SensorDataCategory.SUP_HEATER_TEMP]: [0, 100],
  // ------------- Supervision parameters -------------

  // -------------  Front-End specific parameters -------------
  [SensorDataCategory.UV_INDEX]: [0, 10],
  // -------------  Front-End specific parameters -------------
};

export const SensorDataRange: Record<SensorDataCategory, [number, number]> = {
  // ------------ Cliamte Data Categeory ----------------
  [SensorDataCategory.INDOOR_TEMP]: [-20, 80],
  [SensorDataCategory.OUTDOOR_TEMP]: [-20, 80],
  [SensorDataCategory.INDOOR_HUM]: [0, 100],
  [SensorDataCategory.OUTDOOR_HUM]: [0, 100],
  [SensorDataCategory.INDOOR_LIGHT]: [0, 150000],
  [SensorDataCategory.OUTDOOR_LIGHT]: [0, 150000],
  [SensorDataCategory.INDOOR_PAR]: [0, 1000],
  [SensorDataCategory.OUTDOOR_PAR]: [0, 1000],
  [SensorDataCategory.INDOOR_WET_BULB_TEMP]: [0, 80],
  [SensorDataCategory.OUTDOOR_WET_BULB_TEMP]: [0, 80],
  [SensorDataCategory.INDOOR_DRY_BULB_TEMP]: [0, 80],
  [SensorDataCategory.OUTDOOR_DRY_BULB_TEMP]: [0, 80],
  [SensorDataCategory.INDOOR_WIND_SPEED]: [0, 60],
  [SensorDataCategory.OUTDOOR_WIND_SPEED]: [0, 60],
  [SensorDataCategory.INDOOR_WIND_DIRECTION]: [0, 360], // Must Change to A direction like "SW","N","S",...
  [SensorDataCategory.OUTDOOR_WIND_DIRECTION]: [0, 360], // Must Change to A direction like "SW","N","S",...
  [SensorDataCategory.PRECIPITATION_PRESENCE]: [0, 1], // It's Boolean
  [SensorDataCategory.PRECIPITATION_AMOUNT]: [0, 300],
  // ------------ Cliamte Data Categeory ----------------

  // ------------ Gases ----------------
  [SensorDataCategory.INDOOR_CO]: [0, 1000],
  [SensorDataCategory.OUTDOOR_CO]: [0, 1000],
  [SensorDataCategory.INDOOR_CO2]: [0, 10000],
  [SensorDataCategory.OUTDOOR_CO2]: [0, 10000],
  [SensorDataCategory.INDOOR_VOC]: [0, 500],
  [SensorDataCategory.OUTDOOR_VOC]: [0, 500],
  [SensorDataCategory.INDOOR_AQI]: [0, 500],
  [SensorDataCategory.OUTDOOR_AQI]: [0, 500],
  // ------------ Gases ----------------

  // ------------- Soil -------------
  [SensorDataCategory.SOIL_TEMP]: [-20, 80],
  [SensorDataCategory.SOIL_HUM]: [0, 100],
  [SensorDataCategory.SOIL_PH]: [0, 14],
  [SensorDataCategory.SOIL_EC]: [0, 50000],
  [SensorDataCategory.SOIL_TENSION]: [-100, 0],
  // ------------- Soil -------------

  //------------- Irrigation parameters -------------
  [SensorDataCategory.WATER_TEMP]: [-20, 80],
  [SensorDataCategory.WATER_PH]: [0, 14],
  [SensorDataCategory.WATER_EC]: [0, 50000],
  [SensorDataCategory.WATER_DO]: [0, 100], // must check
  [SensorDataCategory.WATER_FLOW]: [0, 100], // must check
  [SensorDataCategory.WATER_LEVEL]: [0, 100], // must check
  //------------- Irrigation parameters -------------

  // ------------- Leaf parameters -------------
  [SensorDataCategory.LEAF_TEMP]: [-20, 80],
  [SensorDataCategory.LEAF_HUM]: [0, 100],
  [SensorDataCategory.LEAF_COLOR]: [0, 10],
  [SensorDataCategory.LEAF_EVAPORATION]: [0, 100], // AHM CHECK
  [SensorDataCategory.LEAF_VPD]: [0, 8],
  // ------------- Leaf parameters -------------

  // ------------- Supervision parameters -------------
  [SensorDataCategory.SUP_PAD_TEMP]: [0, 40], // Attention
  [SensorDataCategory.SUP_HEATER_TEMP]: [0, 100], // Attention
  // ------------- Supervision parameters -------------

  // -------------  Front-End specific parameters -------------
  [SensorDataCategory.UV_INDEX]: [0, 10],
  // -------------  Front-End specific parameters -------------
};

export const SensorChartLimit: Record<SensorDataCategory, [number, number]> = {
  // ------------ Cliamte Data Categeory ----------------
  [SensorDataCategory.INDOOR_TEMP]: [8, 32],
  [SensorDataCategory.OUTDOOR_TEMP]: [8, 32],
  [SensorDataCategory.INDOOR_HUM]: [20, 80],
  [SensorDataCategory.OUTDOOR_HUM]: [20, 80],
  [SensorDataCategory.INDOOR_LIGHT]: [10000, 50000],
  [SensorDataCategory.OUTDOOR_LIGHT]: [10000, 50000],
  [SensorDataCategory.INDOOR_PAR]: [20, 40000],
  [SensorDataCategory.OUTDOOR_PAR]: [0, 120000],
  [SensorDataCategory.INDOOR_WET_BULB_TEMP]: [-40, 120],
  [SensorDataCategory.OUTDOOR_WET_BULB_TEMP]: [-40, 120],
  [SensorDataCategory.INDOOR_DRY_BULB_TEMP]: [-40, 120],
  [SensorDataCategory.OUTDOOR_DRY_BULB_TEMP]: [-40, 120],
  [SensorDataCategory.INDOOR_WIND_SPEED]: [0, 100],
  [SensorDataCategory.OUTDOOR_WIND_SPEED]: [0, 100],
  [SensorDataCategory.INDOOR_WIND_DIRECTION]: [0, 360],
  [SensorDataCategory.OUTDOOR_WIND_DIRECTION]: [0, 360],
  [SensorDataCategory.PRECIPITATION_PRESENCE]: [0, 100],
  [SensorDataCategory.PRECIPITATION_AMOUNT]: [0, 120],
  // ------------ Cliamte Data Categeory ----------------

  // ------------ Gases ----------------
  [SensorDataCategory.INDOOR_CO]: [0, 1000],
  [SensorDataCategory.OUTDOOR_CO]: [0, 1000],
  [SensorDataCategory.INDOOR_CO2]: [0, 1000],
  [SensorDataCategory.OUTDOOR_CO2]: [0, 1000],
  [SensorDataCategory.INDOOR_VOC]: [0, 1000],
  [SensorDataCategory.OUTDOOR_VOC]: [0, 1000],
  [SensorDataCategory.INDOOR_AQI]: [0, 1000],
  [SensorDataCategory.OUTDOOR_AQI]: [0, 1000],
  // ------------ Gases ----------------

  // ------------- Soil -------------
  [SensorDataCategory.SOIL_TEMP]: [0, 40],
  [SensorDataCategory.SOIL_HUM]: [0, 100],
  [SensorDataCategory.SOIL_PH]: [0, 14],
  [SensorDataCategory.SOIL_EC]: [0, 20000],
  [SensorDataCategory.SOIL_TENSION]: [-75, -25],
  // ------------- Soil -------------

  //------------- Irrigation parameters -------------
  [SensorDataCategory.WATER_TEMP]: [0, 40],
  [SensorDataCategory.WATER_PH]: [0, 14],
  [SensorDataCategory.WATER_EC]: [0, 20000],
  [SensorDataCategory.WATER_DO]: [0, 100],
  [SensorDataCategory.WATER_FLOW]: [0, 100],
  [SensorDataCategory.WATER_LEVEL]: [0, 100],
  //------------- Irrigation parameters -------------

  // ------------- Leaf parameters -------------
  [SensorDataCategory.LEAF_TEMP]: [0, 40],
  [SensorDataCategory.LEAF_HUM]: [0, 100],
  [SensorDataCategory.LEAF_COLOR]: [0, 10],
  [SensorDataCategory.LEAF_EVAPORATION]: [0, 100],
  [SensorDataCategory.LEAF_VPD]: [0, 100],
  // ------------- Leaf parameters -------------

  // ------------- Supervision parameters -------------
  [SensorDataCategory.SUP_PAD_TEMP]: [0, 40],
  [SensorDataCategory.SUP_HEATER_TEMP]: [0, 100],
  // ------------- Supervision parameters -------------

  // -------------  Front-End specific parameters -------------
  [SensorDataCategory.UV_INDEX]: [0, 11],
  // -------------  Front-End specific parameters -------------
};

export const SensorDataColorInterval = {
  [SensorDataCategory.INDOOR_HUM]: ['#00f7ff', '#001eff'],
  [SensorDataCategory.OUTDOOR_HUM]: ['#00f7ff', '#001eff'],
  [SensorDataCategory.OUTDOOR_TEMP]: ['#00FF00', '#ff0000'],
  [SensorDataCategory.INDOOR_TEMP]: ['#7ebd43', '#FA0234'],
  [SensorDataCategory.INDOOR_LIGHT]: ['#ffe100', '#ff9d00'],
  [SensorDataCategory.OUTDOOR_LIGHT]: ['#00FF00', '#ff0000'],
} as const;

export enum ControllerType {
  CLIMATE = 0,
  IRRIGATION,
}

export enum SensorNameLength {
  min = 3,
  max = 30,
}

export enum UpdatePasswordStep {
  First = 0,
  Second,
  Third,
  Forth,
}

export const PasswordFieldLength = [4, 64] as const;

/* 
################################
##      NodeSetting Enums     ##
################################
*/

export enum NodeSetting {
  WORKER = 1,
  CENTRAL_NODE,
  ACCESS_POINT,
  REMOTE_SENSOR = 11,
}

/* 
##################################
##      SafetySetting Enums     ##
##################################
*/

export enum SafetySettingRule {
  GUST_WINDOW = 0,
  GUST_FAN,
}

export enum SafetyWindSpeedLimit {
  MIN = 0,
  MAX = 30,
}

/* 
############################
##      Devices Enums     ##
############################
*/

export enum DeviceChangeReason {
  DEVICE_RESET = 0,
  USER_COMMAND = 1,
  CONTROLLER = 2,
  RULE = 3,
  ALARM = 4,
}

export enum DeviceCategoryGroup {
  ALL = '0',
  CLIMATE = '1',
  IRRIGATION = '2',
  OTHER = '3',
}

export enum DeviceType {
  NORMAL = 1,
  NORMAL_DIMMER,
  TWO_STATE_PERCENTAGE,
  THREE_STATE_PERCENTAGE,
  SIREN,
  PAKRAN,
}

export enum DeviceIdentifier {
  DUMMY = 0,
  SIREN = 1,
  HEATER = 10,
  FLOOR_HEATER = 11,
  FAN = 20,
  SD_CIRCULAR_FAN = 21,
  OD_CIRCULAR_FAN = 22,
  FOGGER = 30,
  FOGGER_FAN = 31,
  GROWLIGHT = 40,
  DIMMABLE_GROWLIGHT = 41,
  LIGHTING = 42,
  PAD_PUMP = 50,
  COOLER = 51,
  PAD_PUMP_HUM = 52,
  PAD_WINDOW = 60,
  CEIL_WINDOW = 61,
  ROLLUP_WINDOW = 62,
  DISCRETE_SHADE_CLOTH = 63,
  CONTINUES_SHADE_CLOTH = 64,
  IRRIGATION_WATER_PUMP = 100,
  IRRIGATION_AERATION_PUMP = 101,
  IRRIGATION_CIRCULATION_PUMP = 102,
  IRRIGATION_WATER_EV = 103,
  IRRIGATION_AERATION_EV = 104,
  IRRIGATION_CIRCULATION_EV = 105,
}

export const groupByOrder = new Map([
  ['fan', [DeviceIdentifier.FAN]],
  [
    'circularFan',
    [DeviceIdentifier.SD_CIRCULAR_FAN, DeviceIdentifier.OD_CIRCULAR_FAN],
  ],
  ['window', [DeviceIdentifier.CEIL_WINDOW, DeviceIdentifier.ROLLUP_WINDOW]],
  [
    'cooler',
    [
      DeviceIdentifier.PAD_PUMP,
      DeviceIdentifier.PAD_PUMP_HUM,
      DeviceIdentifier.FOGGER,
      DeviceIdentifier.FOGGER_FAN,
      DeviceIdentifier.COOLER,
    ],
  ],
  ['heater', [DeviceIdentifier.HEATER, DeviceIdentifier.FLOOR_HEATER]],
  [
    'irrigation',
    [
      DeviceIdentifier.IRRIGATION_WATER_PUMP,
      DeviceIdentifier.IRRIGATION_AERATION_PUMP,
      DeviceIdentifier.IRRIGATION_CIRCULATION_PUMP,
      DeviceIdentifier.IRRIGATION_CIRCULATION_EV,
      DeviceIdentifier.IRRIGATION_AERATION_EV,
      DeviceIdentifier.IRRIGATION_WATER_EV,
    ],
  ],
  [
    'lighting',
    [
      DeviceIdentifier.DISCRETE_SHADE_CLOTH,
      DeviceIdentifier.CONTINUES_SHADE_CLOTH,
      DeviceIdentifier.GROWLIGHT,
      DeviceIdentifier.DIMMABLE_GROWLIGHT,
    ],
  ],
  ['other', [DeviceIdentifier.LIGHTING, DeviceIdentifier.DUMMY]],
]);

/* 
###############################
##      Controller Enums     ##
###############################
*/

/* 
#---------CliamteController Enums-------##
*/

export enum ClimateControlItems {
  CLIMATE_CONTROL,
}

export enum ClimateControlMode {
  PARTITION = 0,
}

export const ClimateControllerMode = {
  [ClimateControlItems.CLIMATE_CONTROL]: ClimateControlMode,
} as const;

export const IdealTemperatureSetting = {
  min: 5,
  max: 45,
  step: 1,
  thumbsGap: 3,
} as const;

export const IdealHumidityRangeSetting = {
  min: 0,
  max: 100,
  step: 5,
  thumbsGap: 3,
} as const;

export enum ClimateControlPrecision {
  LOW = 1,
  MODERATE = 2,
  HIGH = 3,
}

export const PartitionModeAls = {
  [ClimateControlPrecision.LOW]: {
    temperatureStatisfactionTolerance: 2.5,
    humidityStatisfactionTolerance: 20,
  },
  [ClimateControlPrecision.MODERATE]: {
    temperatureStatisfactionTolerance: 1.5,
    humidityStatisfactionTolerance: 15,
  },
  [ClimateControlPrecision.HIGH]: {
    temperatureStatisfactionTolerance: 1,
    humidityStatisfactionTolerance: 10,
  },
} as const;

const climateControlDefaultSetting = {
  [ClimateControllerMode[ClimateControlItems.CLIMATE_CONTROL].PARTITION]: {
    climateConfig: {
      enabled: false,
      mode: ClimateControllerMode[ClimateControlItems.CLIMATE_CONTROL]
        .PARTITION,
      config: {
        temperatureSatisfactionTolerance:
          PartitionModeAls[ClimateControlPrecision.LOW]
            .temperatureStatisfactionTolerance,
        humiditySatisfactionTolerance:
          PartitionModeAls[ClimateControlPrecision.LOW]
            .humidityStatisfactionTolerance,
        partitions: [
          {
            start: [10, 30] as [number, number],
            minTemperature: 20,
            maxTemperature: 40,
            minHumidity: 40,
            maxHumidity: 50,
          },
        ],
      },
    },
  },
  // } satisfies ControllerAutomationApiTypes.ClimateControlSettingResponse,
};

export const defaultClimateConfig = {
  climateControl:
    climateControlDefaultSetting[
      ClimateControllerMode[ClimateControlItems.CLIMATE_CONTROL].PARTITION
    ],
} as const;

/* 
#---------IrrigationController Enums-------##
*/

// Core enums
export enum IrrigationControlItems {
  IRRIGATION_PUMP,
  AERATION_PUMP,
  CIRCULATION_PUMP,
}

// Unified pump mode enum since they're identical
export enum IrrigationPumpMode {
  PARTITION = 0,
  CYCLIC = 1,
}

// Mode mapping
export const IrrigationControllerMode = {
  [IrrigationControlItems.IRRIGATION_PUMP]: IrrigationPumpMode,
  [IrrigationControlItems.AERATION_PUMP]: IrrigationPumpMode,
  [IrrigationControlItems.CIRCULATION_PUMP]: IrrigationPumpMode,
} as const;

export const CyclicModeBoundaries = {
  day: {
    duration: { min: 0, max: 14400 },
    interval: { min: 1, max: 14400 },
  },
  night: {
    duration: { min: 0, max: 14400 },
    interval: { min: 1, max: 14400 },
  },
} as const;

// Common types for configurations
type TimeSlot = [number, number];
type Partition = {
  start: TimeSlot;
  stop: TimeSlot;
};

type CyclicConfig = {
  day: {
    irrigationDuration: number;
    irrigationInterval: number;
  };
  night: {
    irrigationDuration: number;
    irrigationInterval: number;
  };
};

// Default configurations
const DEFAULT_PARTITIONS: Partition[] = [
  {
    start: [14, 30],
    stop: [16, 30],
  },
  {
    start: [17, 30],
    stop: [19, 30],
  },
];

const DEFAULT_CYCLIC_CONFIG: CyclicConfig = {
  day: {
    irrigationDuration: 600,
    irrigationInterval: 1800,
  },
  night: {
    irrigationDuration: 600,
    irrigationInterval: 3600,
  },
};

// Helper function to create pump settings
function createPumpSettings() {
  return {
    [IrrigationPumpMode.PARTITION]: {
      enabled: false,
      mode: IrrigationPumpMode.PARTITION as IrrigationPumpMode.PARTITION,
      config: {
        partitions: [...DEFAULT_PARTITIONS],
      },
    },
    [IrrigationPumpMode.CYCLIC]: {
      enabled: false,
      mode: IrrigationPumpMode.CYCLIC as IrrigationPumpMode.CYCLIC,
      config: { ...DEFAULT_CYCLIC_CONFIG },
    },
  };
}

export const irrigationPumpDefaultSetting = createPumpSettings();
export const aerationPumpDefaultSetting = createPumpSettings();
export const circulateionPumpDefaultSetting = createPumpSettings();

export const defaultIrrigationConfig = {
  irrigationPump: irrigationPumpDefaultSetting[IrrigationPumpMode.PARTITION],
  aerationPump: aerationPumpDefaultSetting[IrrigationPumpMode.CYCLIC],
  circulationPump: circulateionPumpDefaultSetting[IrrigationPumpMode.CYCLIC],
};

/* 
###############################
##      SensorAlarm Enums    ##
###############################
*/

export enum AlarmCriterion {
  min = 0,
  avg,
  max,
  other,
}

export enum AlarmUrgencyLevel {
  low = 0,
  medium,
  high,
  urgent,
}

/*
###############################
##    HumanResource Enums    ##
###############################
*/

// export namespace HumanResourceEnums {
//   export enum UrgencyLevel {
//     LOW = '0',
//     MODERATE = '1',
//     HIGH = '2',
//   }
//
//   export enum Navigation {
//     MY_ACTIVITY = 0,
//     ALL_ACTIVITY = 1,
//     ALL_REPORT = 2,
//     DASHBOARD = 3,
//   }
// }
