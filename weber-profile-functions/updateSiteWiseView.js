import { Application } from "../src/Application.js";
import { IoTSiteWiseActions } from "../src/weber-profile-enum/IoTSiteWiseActions.js";
import { IoTSiteWiseChildren } from "../src/weber-profile-enum/IoTSiteWiseAssets.js";
import { TerminalException } from "../src/weber-profile-exception/WeberProfileError.js";

export const handler = async (e) => {
  let assetNames, actions, assetIds, depth;
  const getForm = (name, action, id) => ({
    name,
    depth: { value: action },
    assetIds: { value: id },
  });
  if (e.pathName) {
    const [, , projectKey, , action] = e.pathName.split("/");
    e.target = {
      form: getForm(projectKey, action, e.params?.get("id")),
      id: "endpoint",
    };
  }
  let responseBody;
  let form = e.target.form;
  if (form) ({ assetNames, actions, assetIds, depth } = form);
  const assetId =
    e.target.selectedOptions?.[0].dataset?.id ||
    e.target.dataset?.id ||
    assetIds?.value;
  const updateState = () => {
    const name = form?.name ?? req.body.project;
    const hierarchy = depth?.value ?? req.body.depth;
    const targetPath = `#/project/${name}/active/${hierarchy}?id=${assetId}`;
    if (window.location.pathname !== targetPath)
      history.pushState(
        {
          id,
          type: e.type,
          tagName: e.target.tagName,
          form: getForm(name, hierarchy, assetId),
        },
        "",
        targetPath,
      );
  };
  const { iotSiteWiseController, projectController } = Application.controllers;
  const getForms = () =>
    [...document.forms].filter((f) => f.name === form.name && !f.hidden);
  const route = (staged = (form ? getForms() : []).length > 1) =>
    staged ? "putActiveAssetInDropdowns" : "putLineAssetInStaging";
  const id = e.target.id;
  const machines = IoTSiteWiseChildren;
  const machine = !!machines[assetId];
  const req = {
    body: {
      form,
      assetId,
      machine,
      project: form?.name,
      depth: depth?.value,
      element: e.target,
      allowedSuffixes:
        "speed,machineDowntime,Temperature,Torque,Resistance,lineName,lineStatus",
    },
  };
  const res = { obj: (data) => (responseBody = data) };
  const selectRouter = {
    back: async () => {
      req.body.project = e.target.dataset.name;
      await iotSiteWiseController.putLinesBackInStaging(req, res);
    },
    node: async () => {
      await iotSiteWiseController.deleteOverlayFromDashboard(req, res);
      form = responseBody.form;
      req.body.project = form.name;
      req.body.assetId = e.target.parentNode.dataset.id;
      await iotSiteWiseController[route()](req, res);
    },
    line: async () => {
      req.body.project = form?.name ?? e.target.parentNode.dataset.project;
      await projectController.getProjectFormFromEntity(req, res);
      req.body.depth = responseBody.depth.value;
      await iotSiteWiseController[route()](req, res);
      updateState();
    },
    machine: async () => {
      await iotSiteWiseController[route()](req, res);
    },
    rest: async () => {
      form.inert = true;
      if (assetNames.value) {
        updateState();
        await iotSiteWiseController[route()](req, res);
      }
      form.inert = false;
    },
    endpoint: async () => {
      form.inert = true;
      if (assetIds.value) {
        updateState();
        await iotSiteWiseController[route()](req, res);
      }
      form.inert = false;
    },
    actions: async () => {
      form.inert = true;
      if (form.reportValidity())
        await IoTSiteWiseActions[actions.value](
          req,
          res,
          iotSiteWiseController,
        );
      form.inert = false;
    },
    controls: async () => {
      form = e.target;
      req.body.form = form;
      req.body.project = form.name;
      await projectController.getProjectFormFromEntity(req, res);
      if (form.reportValidity())
        await IoTSiteWiseActions[responseBody.actions.value](
          req,
          res,
          iotSiteWiseController,
        );
    },
    tileDrill: async () => {
      const toDate = (ms) => new Date(ms).toLocaleDateString("en-CA");
      const btn = e.target;
      const {
        project,
        drill,
        propertyName,
        qualities,
        readingTime,
        aggregates,
      } = btn.dataset;
      const drillObj = JSON.parse(drill);
      const interval = drillObj.interval;
      const anchor = new Date(readingTime);
      const anchorMs = anchor.getTime();
      const windowMs = 24 * 60 * 60 * 1000; //24h x 60m x 60s x 1000ms
      req.body.project = project;
      req.body.form = {
        propertyNames: { value: propertyName },
        startDate: { value: toDate(anchorMs - windowMs) },
        endDate: { value: toDate(anchorMs + windowMs) },
        maxResults: { value: "20" },
        qualities: { value: qualities },
        ordering: { value: "DESCENDING" },
        aggregates: { value: aggregates },
        intervals: { value: interval },
      };
      await projectController.getProjectFormFromEntity(req, res);
      responseBody.actions.options[drillObj.type].selected = true;
      req.body.machine =
        !!machines[responseBody.assetIds.selectedOptions[0].value];
      await IoTSiteWiseActions[responseBody.actions.value](
        req,
        res,
        iotSiteWiseController,
      );
    },
  };

  await selectRouter[id]();
  if (responseBody instanceof TerminalException) responseBody.toTerminal();
};
