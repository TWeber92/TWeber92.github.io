import { Application } from "../src/Application.js";
import { AuthorsNovelsRoutes } from "../src/weber-profile-enum/AuthorsNovelsRoutes.js";
import { CabBookingRoutes } from "../src/weber-profile-enum/CabBookingRoutes.js";
import { CoinApiRoutes } from "../src/weber-profile-enum/CoinApiRoutes.js";
import { MavenLibraryRoutes } from "../src/weber-profile-enum/MavenLibraryRoutes.js";
import { SpringSecurityRoutes } from "../src/weber-profile-enum/SpringSecurityRoutes.js";
import { TerminalException } from "../src/weber-profile-exception/WeberProfileError.js";

//URL only
export const handler = async (e) => {
  let responseBody;
  const [, , project, ,] = e.pathName.split("/");
  let { rest, endpoint, parameter, body, username, password } =
    Object.fromEntries(e.params);
  const method = rest;
  const textarea = body;
  const req = {
    body: {
      project,
      parameter,
      method: rest,
      endpoint: endpoint,
      payload: textarea,
      authHeader:
        username && password
          ? `Basic ${btoa(`${username}:${password}`)}`
          : null,
    },
  };
  // if (!e.pathName) btn.disabled = true;
  const {
    projectController,
    authorsNovelsController,
    springSecurityController,
    cabBookingController,
    mavenLibraryController,
    coinApiController,
  } = Application.controllers;

  const res = { obj: (data) => (responseBody = data) };

  if (textarea) await projectController.handleTextAreaFormat(req, res); //args - payload
  if (responseBody instanceof TerminalException) {
    // btn.disabled = false;
    return responseBody.toTerminal();
  } else req.body.payload = responseBody;
  const router = {
    "spring-security": async () =>
      await SpringSecurityRoutes[method][endpoint](
        req,
        res,
        springSecurityController,
      ),
    "authors-novels": async () =>
      await AuthorsNovelsRoutes[method][endpoint](
        req,
        res,
        authorsNovelsController,
      ),
    "maven-library": async () =>
      await MavenLibraryRoutes[method][endpoint](
        req,
        res,
        mavenLibraryController,
      ),
    "cab-booking": async () =>
      await CabBookingRoutes[method][endpoint](req, res, cabBookingController),
    "coin-api": async () =>
      await CoinApiRoutes[method][endpoint](req, res, coinApiController),
  };

  await router[project]();
  if (responseBody instanceof TerminalException) responseBody.toTerminal();
};
