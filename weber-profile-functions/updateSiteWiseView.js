import { Application } from "../src/Application.js";
import { IoTSiteWiseActions } from "../src/weber-profile-enum/IoTSiteWiseActions.js";
import { IoTSiteWiseChildren } from "../src/weber-profile-enum/IoTSiteWiseAssets.js";
import { TerminalException } from "../src/weber-profile-exception/WeberProfileError.js";

export const handler = async (e) => {
  let raw = {};
  let responseBody;
  const form = e.target?.form;
  let [, , project, ,] = e.pathName?.split("/") ?? [];
  if (e.target) raw = Object.fromEntries(new FormData(form));
  else if (e.params) raw = Object.fromEntries(e.params);
  let {
    back,
    radio,
    depth,
    actions,
    reFocus,
    assetIds,
    endDate,
    intervals,
    startDate,
    qualities,
    ordering,
    aggregates,
    maxResults,
    assetNames,
    propertyNames,
  } = raw;
  const action = actions;
  const id = e.target?.id;
  project = project ?? form?.name;
  const machine = !!IoTSiteWiseChildren[assetIds];
  const req = {
    body: {
      depth,
      project,
      machine,
      assetIds,
      endDate,
      startDate,
      qualities,
      aggregates,
      propertyNames,
      endTime: endDate,
      interval: intervals,
      startTime: startDate,
      timeOrdering: ordering,
      aggregateTypes: aggregates,
      maxResults: Number(maxResults),
      propertiesNeeded: propertyNames,
      allowedSuffixes:
        "speed,machineDowntime,Temperature,Torque,Resistance,lineName,lineStatus",
    },
  };
  const res = { obj: (data) => (responseBody = data) };
  const { iotSiteWiseController } = Application.controllers;

  if (reFocus) {
    await iotSiteWiseController.deleteOverlayFromDashboard(req, res);
    await iotSiteWiseController.putActiveAssetInDropdowns(req, res); //<g>
    return;
  } else if (back) {
    await iotSiteWiseController.putLinesBackInStaging(req, res);
    return;
  } //back button
  else if (radio) {
    req.body.assetIds = radio;
    await iotSiteWiseController.putActiveAssetInDropdowns(req, res);
    return;
  } //<input>

  const selectRouter = {
    rest: async () => {
      form.inert = true;
      req.body.assetIds = form.assetNames.selectedOptions[0].dataset.id;
      if (assetNames)
        await iotSiteWiseController.putActiveAssetInDropdowns(req, res);
      form.inert = false;
    },
    endpoint: async () => {
      form.inert = true;
      req.body.assetIds = form.assetIds.selectedOptions[0].id;
      if (assetIds)
        await iotSiteWiseController.putActiveAssetInDropdowns(req, res);
      form.inert = false;
    },
  };

  if (id) return await selectRouter[id]();
  await IoTSiteWiseActions[action](req, res, iotSiteWiseController);
  if (responseBody instanceof TerminalException) responseBody.toTerminal();
};

