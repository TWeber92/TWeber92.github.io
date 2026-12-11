import { Application } from "../src/Application.js";
import { AuthorsNovelsRoutes } from "../src/weber-profile-enum/AuthorsNovelsRoutes.js";
import { CabBookingRoutes } from "../src/weber-profile-enum/CabBookingRoutes.js";
import { CoinApiRoutes } from "../src/weber-profile-enum/CoinApiRoutes.js";
import { MavenLibraryRoutes } from "../src/weber-profile-enum/MavenLibraryRoutes.js";
import { SpringSecurityRoutes } from "../src/weber-profile-enum/SpringSecurityRoutes.js";
import { handler as updateSiteWiseView } from "./updateSiteWiseView.js";
export const handler = async (e) => {
  let responseBody;
  const { projectController } = Application.controllers;
  const form = e.target.form;
  const { rest, endpoint, assetsIds } = form;
  const project = form?.name;
  if (project === "iot-sitewise") return updateSiteWiseView(e);
  const method = rest.value || null;
  const id = e.target.id;
  const endpoints = {
    "spring-security": SpringSecurityRoutes[method],
    "authors-novels": AuthorsNovelsRoutes[method],
    "cab-booking": CabBookingRoutes[method],
    "maven-library": MavenLibraryRoutes[method],
    "coin-api": CoinApiRoutes[method],
  };
  const routes = project ? endpoints[project] : undefined;
  const req = {
    body: {
      project,
      routes,
      method,
      endpoint: endpoint.value,
      id: assetsIds?.value,
    },
  };
  const res = { obj: (data) => (responseBody = data) };

  const selectRouter = {
    body: async () =>
      await projectController.putClientBodyOnOffDisplay(req, res),
    rest: async () => {
      if (method) await projectController.putEndpointsInSelection(req, res);
    },
    endpoint: async () => {
      if (endpoint.value)
        await projectController.putInputControlsInClient(req, res);
    },
  };

  await selectRouter[id]();
};
