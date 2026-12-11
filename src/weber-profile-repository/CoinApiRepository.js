import { DocumentClient } from "../weber-profile-client/DocumentClient.js";
import {
  CloudFlareException,
  WeberProfileError,
} from "../weber-profile-exception/WeberProfileError.js";

export class CoinApiRepository extends DocumentClient {
  constructor(view, coinApi) {
    super();
    this.#entity = view.entity;
    this.#coinApi = coinApi;
  }

  #entity;
  #coinApi;

  get entity() {
    return this.#entity;
  }

  async getPasswordResetPin(method, endpoint, payload) {
    const ex = new CloudFlareException({ operation: "getPasswordResetPin" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.POST(
      endpoint,
      (method = undefined),
      {},
      payload,
    );
    WeberProfileError.hideNode();
    return result;
  }

  async getAuthenticatedUser(method, endpoint) {
    const ex = new CloudFlareException({ operation: "getAuthenticatedUser" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.GET(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async getQuarterByStateName(method, endpoint, push, path) {
    if (window.location.pathname !== path) push();
    const ex = new CloudFlareException({ operation: "getQuarterByStateName" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.GET(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }
  async postAllStateQuarters(method, endpoint) {
    const ex = new CloudFlareException({ operation: "postAllStateQuarters" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.POST(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }
  async postUserSessionLogin(method, endpoint, payload) {
    const ex = new CloudFlareException({ operation: "postUserSessionLogin" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.POST(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }
  async postNewUserSession(method, endpoint, payload) {
    const ex = new CloudFlareException({ operation: "postNewUserSession" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.POST(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }
  async postUserSessionLogout(method, endpoint) {
    const ex = new CloudFlareException({ operation: "postUserSessionLogout" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.POST(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async putUserCollection(method, endpoint, payload) {
    const ex = new CloudFlareException({ operation: "putUserCollection" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.PUT(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async putUserPassword(method, endpoint, payload) {
    const ex = new CloudFlareException({ operation: "putUserPassword" });
    ex.toToast({ ...ex.to() });
    const result = await this.#coinApi.PUT(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  putStateQuarterOverlayTogether(context) {
    super.PUT(context, ({ key, overlay, coin, details }) => {
      const project = this.#entity[key];
      const dashboard = project.children.dashboard;
      overlay.append(coin, details);
      if (dashboard.children.overlay)
        dashboard.replaceChild(overlay, dashboard.lastChild);
      else dashboard.append(overlay);
    });
  }

  putUserDataInMemberCard(context) {
    super.PUT(
      context,
      ({ key, authenticated, email, favorites, archive, createdAt, id }) => {
        const project = this.#entity[key];
        const dashboard = project.children.dashboard;
        const card = dashboard.children.card;
        const { cardHead, session, collections } = card.firstChild.children;
        const identity = cardHead.firstChild.children;
        identity.email.textContent = email;
        identity.userId.textContent = id;
        identity.authState.dataset.authState = authenticated
          ? "authenticated"
          : "";
        identity.authState.textContent = authenticated
          ? "Authenticated"
          : "Unauthenticated";
        cardHead.children.createdAt.textContent = createdAt;
        session.firstChild.textContent = `Welcome ${email.split("@")[0]}`;
        this.putCollectionsInMemberCard({ collections, favorites, archive });
      },
    );
  }

  putCollectionsInMemberCard(context) {
    super.PUT(context, ({ collections, favorites, archive }) => {
      collections.hidden = false;
      [...collections].forEach((dd) => {
        for (const name of { favorites, archive }[dd.name]) {
          const clone = dd.options[0].cloneNode(true);
          clone.id = name;
          clone.value = name;
          clone.textContent = name;
          if (dd.options[name]) dd.replaceChild(clone, dd.options[name]);
          else dd.append(clone);
        }
        dd.options[0].selected = true;
      });
    });
  }

  putCardInDashboard(context) {
    return super.PUT(context, ({ dashboard, card }) => {
      const section = card.firstChild.children;
      const collections = section.collections;
      if (dashboard.children.card)
        dashboard.replaceChild(card, dashboard.firstChild);
      else dashboard.append(card);
      return collections;
    });
  }
}
