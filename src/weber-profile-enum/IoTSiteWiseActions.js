export const IoTSiteWiseActions = Object.freeze({
  Hierarchy: async (req, res, controller) =>
    controller.putLineAssetInStaging(req, res),
  Overview: async (req, res, controller) =>
    controller.getAssetMetricLatestValue(req, res),
  "Hierarchy Tree": async (req, res, controller) =>
    controller.getAssetHierarchyTree(req, res),
  "Property History": async (req, res, controller) =>
    controller.getAssetPropertyHistoricalValues(req, res),
  "Property Aggregates": async (req, res, controller) =>
    controller.getAssetPropertyAggregateValues(req, res),
});

export const IoTSiteWiseEndpoints = Object.freeze({
  STAGING: "/api/hierarchy/props",
  OVERVIEW: "",
  HIERARCHY_TREE: "",
  PROPERTY_HISTORY: "",
  PROPERTY_AGGREGATES: "",
});

export const IoTSiteWiseHierarchy = Object.freeze({
  PARENT: "PARENT",
  CHILD2: "CHILD2",
  CHILD1: "CHILD1",
});

export const IoTSiteWiseThresholds = Object.freeze({
  Temperature: { warn: 220, crit: 240, direction: "above", min: 0, max: 300 },
  Torque: { warn: 15, crit: 18, direction: "above", min: 0, max: 25 },
  Resistance: { warn: 400, crit: 300, direction: "below", min: 0, max: 600 },
  Downtime: { warn: 30, crit: 60, direction: "above", min: 0, max: 90 },
});

export const IoTSiteWiseHistoryDefaults = Object.freeze({
  startDate: "2026-11-01",
  endDate: "2026-11-29",
  qualities: ["GOOD"],
  timeOrdering: "ASCENDING",
  interval: "1h",
  aggregateTypes: ["AVERAGE"],
  maxResults: 20,
  propertyOptions: (machine) =>
    machine
      ? ["X1 Servo Motor Temperature", "X1 Positioning Average Torque"]
      : ["speed", "machineDowntime"],
  ordering: ["ASCENDING", "DESCENDING"],
  qualities: ["GOOD", "UNCERTAIN", "BAD"],
  intervals: ["1m", "5m", "15m", "1h", "1d"],
  aggregates: [
    "AVERAGE",
    "SUM",
    "COUNT",
    "MAXIMUM",
    "MINIMUM",
    "STANDARD_DEVIATION",
  ],
  actions: Object.keys(IoTSiteWiseActions),
  depth: Object.keys(IoTSiteWiseHierarchy),
  hierarchy: ["Hierarchy"],
  drill_actions: {
    Temperature: { type: "propertyHistory", interval: "1d" },
    Torque: { type: "propertyHistory", interval: "1d" },
    speed: { type: "propertyHistory", interval: "1d" },
    Downtime: { type: "propertyAggregates", interval: "15m" },
  },
  // history_suffixes: ["Temperature", "Torque", "speed", "Downtime"],
  state_labels: { lineStatus: { 1: "RUNNING", 0: "STOPPED" } },
  stale_seconds: 300,
});

export const IoTSiteWisePropertyMetadata = Object.freeze({
  "X1 Servo Motor Temperature": {
    unit: "°F",
  },
  "X1 Positioning Average Torque": {
    unit: "Nm",
  },
  speed: {
    unit: "RPM",
  },
  machineDowntime: {
    unit: "Minutes",
  },
});
