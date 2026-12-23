import { DocumentClient } from "../weber-profile-client/DocumentClient.js";
import {
  CloudFlareException,
  RenderAPIException,
  WeberProfileError,
} from "../weber-profile-exception/WeberProfileError.js";

export class SpringSecurityRepository extends DocumentClient {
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
  async getSecurityTableSchema(project) {
    const ex = new CloudFlareException({ operation: "getSecurityTableSchema" });
    ex.toToast({ ...ex.to() });
    const result = await this.#profile.GET(
      `/api/v1/project?projectName=${project}`,
    );
    WeberProfileError.hideNode();
    return result;
  }

  async getInfyBankCustomers(endpoint, method, auth) {
    const ex = new RenderAPIException({ operation: "getInfyBankCustomers" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, method, {
      Authorization: auth,
    });
    WeberProfileError.hideNode();
    return result;
  }

  async getBankCustomerById(endpoint, method, auth) {
    const ex = new RenderAPIException({ operation: "getBankCustomerById" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, method, {
      Authorization: auth,
    });
    WeberProfileError.hideNode();
    return result;
  }

  async postCustomerToBank(endpoint, method, auth, payload) {
    const ex = new RenderAPIException({ operation: "postCustomerToBank" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.POST(
      endpoint,
      method,
      {
        Authorization: auth,
      },
      payload,
    );
    WeberProfileError.hideNode();
    return result;
  }

  async putNewEmailInCustomerById(endpoint, method, auth, payload) {
    const ex = new RenderAPIException({
      operation: "putNewEmailInCustomerById",
    });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.PUT(
      endpoint,
      method,
      {
        Authorization: auth,
      },
      payload,
    );
    WeberProfileError.hideNode();
    return result;
  }

  async deleteBankCustomer(endpoint, method, auth) {
    const ex = new RenderAPIException({ operation: "deleteBankCustomer" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.DELETE(endpoint, method, {
      Authorization: auth,
    });
    WeberProfileError.hideNode();
    return result;
  }

  putAuthGroupInClientDisplay(key) {
    super.PUT(key, (k) => {
      const security = this.#entity[k];
      const form = security.children[k];
      const authGroup = form.children.auth;
      const { username, password } = form;
      username.disabled = false;
      password.disabled = false;
      authGroup.hidden = false;
    });
  }
  getSecurityTablesFromDataBase(database) {
    return super.GET(database, (db) => {
      const customersTable = db.children.customers.firstChild;
      const customersHead = customersTable.children.thead.firstChild;
      const headRow = customersHead.children;
      return { customersTable, headRow };
    });
  }
}
