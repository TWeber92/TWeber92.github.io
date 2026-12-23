import { Application } from "../src/Application.js";
import { AuthorsNovelsRoutes } from "../src/weber-profile-enum/AuthorsNovelsRoutes.js";
import { CabBookingRoutes } from "../src/weber-profile-enum/CabBookingRoutes.js";
import { CoinApiRoutes } from "../src/weber-profile-enum/CoinApiRoutes.js";
import { MavenLibraryRoutes } from "../src/weber-profile-enum/MavenLibraryRoutes.js";
import { SpringSecurityRoutes } from "../src/weber-profile-enum/SpringSecurityRoutes.js";
import { handler as updateSiteWiseView } from "./updateSiteWiseView.js";

export const handler = async (e) => {
  let raw = {};
  let responseBody;
  const form = e.target?.form;
  let [, , project, ,] = e.pathName ?? [];
  project = project ?? form?.name;
  if (e.params) raw = Object.fromEntries(e.params);
  else raw = Object.fromEntries(new FormData(form));
  const id = e.target.id;
  if (project === "iot-sitewise") return updateSiteWiseView(e);
  let { rest, endpoint } = raw;
  const { projectController } = Application.controllers;
  const method = rest || null;
  const endpoints = {
    "spring-security": SpringSecurityRoutes[method],
    "authors-novels": AuthorsNovelsRoutes[method],
    "cab-booking": CabBookingRoutes[method],
    "maven-library": MavenLibraryRoutes[method],
    "coin-api": CoinApiRoutes[method],
  };
  const routes = endpoints[project];
  const req = {
    body: {
      project,
      routes,
      method,
      endpoint,
    },
  };
  const res = { obj: (data) => (responseBody = data) };
  const selectRouter = {
    rest: async () => {
      if (method) await projectController.putEndpointsInSelection(req, res);
    },
    endpoint: async () => {
      if (endpoint) await projectController.putInputControlsInClient(req, res);
    },
    body: async () => {
      req.body.textarea = form.body[1];
      await projectController.putRequiredOnTextarea(req, res);
    },
  };

  await selectRouter[id]();
};


