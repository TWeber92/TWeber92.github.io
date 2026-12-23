import { handler as postUi } from "./postUi.js";
import { handler as updateProjectView } from "./updateProjectView.js";
import { Logger } from "../src/weber-profile-utility/Logger.js";
export const event = async (e) => {
  document.body.style.setProperty("cursor", "wait", "important");
  const type = e.type;
  const [tag] = e.composedPath();
  const tagName = tag.tagName.toLowerCase() || "document";
  const id = tag.id || "app";
  const route = `${type}:/${tagName}/${id}`;

  const router = {
    "load:/ui/post": async () => await postUi(e),
    "click:/select/rest": async () => await updateProjectView(e),
    "click:/select/endpoint": async () => await updateProjectView(e),
    "change:/input/body": async () => await updateProjectView(e),
  };

  try {
    if (type !== "mouseout") console.log(route);
    if (router[route]) await router[route]();
  } catch (err) {
    Logger.emit("debug", {
      message: `Unhandled event failure: ${err?.message || err}`,
      meta: {
        route,
        name: err.name,
        trace: err.stack,
      },
    });
  } finally {
    document.body.style.removeProperty("cursor");
  }
};

export const request = async (views) => {
  document.body.style.setProperty("cursor", "wait", "important");
  const routeRegistry = Object.values(views)
    .map((view) => view.routes)
    .filter(Boolean);
  const rawHash = window.location.hash;
  const [pathName = "", hashSearch = ""] = rawHash.split("?");
  const params = new URLSearchParams(hashSearch);
  params.sort();
  const query = params.toString();
  const handlers = routeRegistry
    .find((routeMap) => routeMap.has(pathName))
    ?.get(pathName);
  const payload = {
    pathName,
    params: query ? params : null,
  };

  try {
    if (handlers) for (const handler of handlers) await handler(payload);
  } catch (err) {
    Logger.emit("debug", {
      message: `Unhandled route failure: ${err?.message || err}`,
      meta: {
        name: err.name,
        trace: err.stack,
      },
    });
  } finally {
    document.body.style.removeProperty("cursor");
  }
};
