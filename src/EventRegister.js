import { event, request } from "../weber-profile-functions/index.js";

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
  async #registerLoadedListener() {
    window.addEventListener("load", async (e) => {
      await event(this.#patchEvent(e, "UI", "post"));
      await this.#registerWindowStateListener();
    });
  }
  async #registerWindowStateListener() {
    const views = EventRegister.viewInstance.views;
    await request(views);
    window.addEventListener("popstate", async (e) => {
      if (!e.state) return await request(views);
    });
  }
  async registerToggleListener() {
    document.body.addEventListener("toggle", async (e) => {
      const form = e.target?.form;
      if (!form) return;
      const [baseRoute] = window.location.hash.split("?");
      const queryString = new URLSearchParams(
        new FormData(form, e.submitter),
      ).toString();
      window.location.hash = `${baseRoute}?${queryString}`;
      await request(EventRegister.viewInstance.views);
    });
  }
  async #registerChangeListener() {
    document.body.addEventListener("change", async (e) => {
      const element = e.target;
      const form = element?.form;
      if (form?.actions && form.checkValidity()) {
        form.requestSubmit();
        form.actions.selectedIndex = 0;
      }
      if (form?.radio) form.requestSubmit();
      else await event(e);
    });
  }
  async #registerSubmitListener() {
    document.body.addEventListener(
      "submit",
      async (e) => {
        const form = e.target;
        if (form.method === "dialog") return;
        e.preventDefault();
        const [baseRoute] = window.location.hash.split("?");
        const queryString = new URLSearchParams(
          new FormData(form, e.submitter),
        ).toString();
        window.location.hash = `${baseRoute}?${queryString}`;
        await request(EventRegister.viewInstance.views);
      },
      { capture: true },
    );
  }
  #patchEvent(e, tagName, id) {
    e.composedPath = () => [{ tagName, id }];
    return e;
  }
}
