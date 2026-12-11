import { handler as updateMenuView } from "./updateMenuView.js";
import { handler as postUi } from "./postUi.js";
import { handler as postProjectView } from "./postProjectView.js";
import { handler as updateCarouselView } from "./updateCarouselView.js";
import { handler as updateProjectView } from "./updateProjectView.js";
import { handler as postProjectForm } from "./postProjectForm.js";
import { handler as updateSiteWiseView } from "./updateSiteWiseView.js";
import { handler as deleteOverlay } from "./deleteOverlay.js";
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
    "click:/button/close": async () => await deleteOverlay(e),
    "click:/button/hamburger": async () => await updateMenuView(e),
    "click:/button/project": async () => await postProjectView(e),
    "click:/button/next": async () => await updateCarouselView(e),
    "click:/button/prev": async () => await updateCarouselView(e),
    "click:/span/next": async () => await updateCarouselView(e),
    "click:/span/prev": async () => await updateCarouselView(e),
    "click:/select/rest": async () => await updateProjectView(e),
    "click:/select/endpoint": async () => await updateProjectView(e),
    "click:/button/body": async () => await updateProjectView(e),
    "submit:/form/project-form": async () => await postProjectForm(e),
    "click:/button/line": async () => await updateSiteWiseView(e),
    "change:/input/line": async () => await updateSiteWiseView(e),
    "change:/input/machine": async () => await updateSiteWiseView(e),
    "click:/select/actions": async () => await updateSiteWiseView(e),
    "click:/rect/node": async () => await updateSiteWiseView(e),
    "click:/button/back": async () => await updateSiteWiseView(e),
    "submit:/form/controls": async () => await updateSiteWiseView(e),
    "click:/button/tileDrill": async () => await updateSiteWiseView(e),
  };

  try {
    if (type !== "mouseout") console.log(route);
    if (router[route]) await router[route]();
  } catch (err) {
    Logger.emit("debug", {
      message: `Unhandled route failure: ${err?.message || err}`,
      meta: {
        route,
        name: err.name,
        trace: err.stack
      },
    });
  } finally {
    document.body.style.removeProperty("cursor");
  }
};
