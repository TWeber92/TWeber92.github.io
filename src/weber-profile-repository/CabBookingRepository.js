import { DocumentClient } from "../weber-profile-client/DocumentClient.js";
import {
  CloudFlareException,
  RenderAPIException,
  WeberProfileError,
} from "../weber-profile-exception/WeberProfileError.js";

export class CabBookingRepository extends DocumentClient {
  constructor(view, render, profile) {
    super();
    this.#entity = view.entity;
    this.#render = render;
    this.#profile = profile;
  }

  #entity;
  #render;
  #profile;

  get entity() {
    return this.#entity;
  }

  async getCabBookingTableSchema(project) {
    const ex = new CloudFlareException({
      operation: "getCabBookingTableSchema",
    });
    ex.toToast({ ...ex.to() });
    const result = await this.#profile.GET(
      `/api/v1/project?projectName=${project}`,
    );
    WeberProfileError.hideNode();
    return result;
  }
  async getCabBookings(endpoint, method) {
    const ex = new RenderAPIException({ operation: "getCabBookings" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async postNewCab(endpoint, method, payload) {
    const ex = new RenderAPIException({ operation: "postNewCab" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.POST(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }
}
