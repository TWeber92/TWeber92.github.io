import { event } from "../weber-profile-functions/index.js";

export class EventRegister {
  constructor() {
    this.#registerListeners();
  }

  static viewInstance;

  #registerListeners() {
    this.#registerClickListener();
    this.#registerInputListener();
    this.#registerSubmitListener();
    this.#registerChangeListener();
    this.#registerLoadedListener();
    // this.#registerPointerListeners();
  }

  #registerClickListener() {
    document.addEventListener("click", async (e) => {
      if (e.target.nodeType !== 1) return;
      await event(e);
    });
  }
  #registerInputListener() {
    document.addEventListener("input", async (e) => {
      if (e.target.nodeType !== 1) return;
      await event(e);
    });
  }
  #registerSubmitListener() {
    document.addEventListener("submit", async (e) => {
      e.preventDefault();
      await event(e);
    });
  }
  async #registerPointerListeners() {
    document.addEventListener("mouseover", async (e) => {
      if (e.target.nodeType !== 1) return;
      await event(e);
    });
    document.addEventListener("mouseout", async (e) => {
      if (e.target.nodeType !== 1) return;
      await event(e);
    });
  }
  async #registerChangeListener() {
    document.addEventListener("change", async (e) => {
      await event(e);
    });
  }
  async #registerLoadedListener() {
    window.addEventListener("load", async (e) => {
      await event(this.#patchEvent(e, "UI", "post"));
      this.#registerWindowStateListener();
    });
  }
  async #registerWindowStateListener() {
    this.#handleIncomingUrl(EventRegister.viewInstance.views);
    window.addEventListener("popstate", async (e) => {
      if (!e.state) return;
      await event({
        type: e.state.type,
        target: { ...e.state },
        composedPath: () => [{ ...e.state }],
      });
    });
  }
  #handleIncomingUrl(views) {
    const routeRegistry = Object.values(views)
      .map((view) => view.routes)
      .filter(Boolean);
    const rawHash = window.location.hash;
    const [pathName = "", hashSearch = ""] = rawHash.split("?");
    console.log(pathName);
    const params = new URLSearchParams(hashSearch);
    console.log(params);
    params.sort();
    const query = params.toString();
    const handlers = routeRegistry
      .find((routeMap) => routeMap.has(pathName))
      ?.get(pathName);
    const payload = {
      pathName,
      params: query ? params : null,
    };
    if (handlers) for (const handler of handlers) handler(payload);
  }
  #patchEvent(e, tagName, id) {
    e.composedPath = () => [{ tagName, id }];
    return e;
  }
}
