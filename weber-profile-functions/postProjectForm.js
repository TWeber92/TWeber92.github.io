import { Application } from "../src/Application.js";
import { AuthorsNovelsRoutes } from "../src/weber-profile-enum/AuthorsNovelsRoutes.js";
import { CabBookingRoutes } from "../src/weber-profile-enum/CabBookingRoutes.js";
import { CoinApiRoutes } from "../src/weber-profile-enum/CoinApiRoutes.js";
import { MavenLibraryRoutes } from "../src/weber-profile-enum/MavenLibraryRoutes.js";
import { SpringSecurityRoutes } from "../src/weber-profile-enum/SpringSecurityRoutes.js";
import { TerminalException } from "../src/weber-profile-exception/WeberProfileError.js";

export const handler = async (e) => {
  const [, , key] = e.pathName ? e.pathName.split("/") : [];
  const getForm = ({
    username,
    password,
    rest,
    endpoint,
    parameter,
    body,
  }) => ({
    name: key,
    username: { value: username },
    password: { value: password },
    rest: { value: rest },
    endpoint: { value: endpoint },
    parameter: { value: parameter },
    body: { value: body },
  });
  let responseBody;
  const evaluateForm = (form = null) => {
    form = form ?? e.target;
    const { username, password, rest, endpoint, parameter, body } = form || {};
    return {
      form,
      method: rest?.value,
      ep: endpoint?.value,
      btn: form?.button,
      project: form?.name ?? key,
      textarea: form ? body[1] : {},
      req: {
        body: {
          project: form?.name ?? key,
          method: rest?.value,
          endpoint: endpoint?.value,
          parameter: parameter?.value,
          payload: body?.[1]?.value || null,
          authHeader:
            username?.value && password?.value
              ? `Basic ${btoa(`${username.value}:${password.value}`)}`
              : null,
        },
      },
    };
  };
  let { form, method, ep, btn, project, textarea, req } = evaluateForm();
  if (!e.pathName) btn.disabled = true;
  const {
    projectController,
    authorsNovelsController,
    springSecurityController,
    cabBookingController,
    mavenLibraryController,
    coinApiController,
  } = Application.controllers;

  const res = { obj: (data) => (responseBody = data) };

  if (textarea.value) await projectController.handleTextAreaFormat(req, res); //args - payload
  if (responseBody instanceof TerminalException) {
    btn.disabled = false;
    return responseBody.toTerminal();
  } else req.body.payload = responseBody;
  const router = {
    "spring-security": async () =>
      await SpringSecurityRoutes[method][ep](
        req,
        res,
        springSecurityController,
      ),
    "authors-novels": async () =>
      await AuthorsNovelsRoutes[method][ep](req, res, authorsNovelsController),
    "maven-library": async () =>
      await MavenLibraryRoutes[method][ep](req, res, mavenLibraryController),
    "cab-booking": async () =>
      await CabBookingRoutes[method][ep](req, res, cabBookingController),
    "coin-api": async () => {
      const params = e.params ? Object.fromEntries(e.params) : {};
      const stateName = req.body.parameter || params.stateName;
      const targetPath = `#/project/${project}/active?stateName=${stateName}`;
      if (e.pathName) {
        if (!e.params) return;
        form = getForm({
          rest: "GET",
          endpoint: "/api/coin?stateName={stateName}",
          parameter: params.stateName,
        });
        ({ method, ep, req } = evaluateForm(form));
      }
      req.body.state = {
        push: () =>
          history.pushState(
            {
              type: "submit",
              tagName: "form",
              form: { parameter: { value: stateName } },
            },
            "",
            targetPath,
          ),
        path: targetPath,
      };
      await CoinApiRoutes[method][ep](req, res, coinApiController);
    },
  };

  await router[project]();
  if (btn) btn.disabled = false;
  if (responseBody instanceof TerminalException) responseBody.toTerminal();
};
