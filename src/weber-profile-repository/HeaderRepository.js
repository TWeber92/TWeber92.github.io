import { HtmlStore } from "../HtmlStore.js";
import { DocumentClient } from "../weber-profile-client/DocumentClient.js";

export class HeaderRepository extends DocumentClient {
  constructor(view) {
    super();
    this.#entity = view.entity;
  }

  #entity;

  getHeaderContextWithHtml(html) {
    return super.GET(html, (t) => HtmlStore.from(t).nodes);
  }

  getButtonsFromEntity() {
    return super.GET(this.#entity, ({ nav, menu }) =>
      !nav.hidden ? nav.children : menu.children,
    );
  }

  putHeaderAssemblyTogether(entity) {
    super.PUT(entity, ({ title, menu, hamburger, buttons }) => {
      menu.firstChild.append(...Object.values(buttons)); //buttons needs to be converted to iterable
      const { header } = this.#entity;
      header.append(title, menu, hamburger);
      this.#entity.menu = menu;
    });
  }
  putNewMenuButtonInHeader(menuBtn) {
    super.PUT(
      menuBtn,
      (mb) => (mb.textContent = this.#entity.nav.hidden ? "🍔" : "❌"),
    );
  }

  putMenuNavOnOffDisplay(buttons) {
    super.PUT(buttons, (btns) => {
      const { nav, menu } = this.#entity;
      const hidden = nav.hidden;
      nav.hidden = hidden ? false : true;
      nav.hidden ? menu.append(...btns) : nav.append(...btns);
      document.body.dataset.overlay = nav.hidden ? "false" : "true";
    });
  }
}
