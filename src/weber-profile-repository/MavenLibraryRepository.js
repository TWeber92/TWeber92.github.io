import { DocumentClient } from "../weber-profile-client/DocumentClient.js";
import {
  CloudFlareException,
  RenderAPIException,
  WeberProfileError,
} from "../weber-profile-exception/WeberProfileError.js";

export class MavenLibraryRepository extends DocumentClient {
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
  async getMavenLibraryTableSchema(project) {
    const ex = new CloudFlareException({
      operation: "getMavenLibraryTableSchema",
    });
    ex.toToast({ ...ex.to() });
    const result = await this.#profile.GET(
      `/api/v1/project?projectName=${project}`,
    );
    WeberProfileError.hideNode();
    return result;
  }

  async getMemberByIsbn(endpoint, method, payload) {
    const ex = new RenderAPIException({ operation: "getMemberByIsbn" });
    ex.toToast({ ...ex.to() });
    method = "POST";
    const result = await this.#render.GET(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async getLibraryMembers(endpoint, method) {
    const ex = new RenderAPIException({ operation: "getLibraryMembers" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async getLibraryBooks(endpoint, method) {
    const ex = new RenderAPIException({ operation: "getLibraryBooks" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async postBookToBooksTable(endpoint, method, payload) {
    const ex = new RenderAPIException({ operation: "postBookToBooksTable" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.POST(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async postMemberToMembersTable(endpoint, method, payload) {
    const ex = new RenderAPIException({
      operation: "postMemberToMembersTable",
    });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.POST(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async putAuthorInBookById(endpoint, method, payload) {
    const ex = new RenderAPIException({ operation: "putAuthorInBookById" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.PUT(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async deleteBook(endpoint, method, payload) {
    const ex = new RenderAPIException({ operation: "deleteBook" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.DELETE(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }
  getTableRowCount(table) {
    return super.GET(table.children, ({ tbody }) => {
      const lastRow = tbody.lastChild;
      return parseInt(lastRow.cells[0].textContent) ?? 0;
    });
  }
  getMavenTablesFromDataBase(database) {
    return super.GET(database, (db) => {
      const booksTable = db.children.books.firstChild;
      const membersTable = db.children.members.firstChild;
      const membersHead = membersTable.children.thead.firstChild;
      const headRow = membersHead.children;
      return { booksTable, membersTable, headRow };
    });
  }
}
