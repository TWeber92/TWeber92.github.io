import { DocumentClient } from "../weber-profile-client/DocumentClient.js";
import {
  CloudFlareException,
  RenderAPIException,
  WeberProfileError,
} from "../weber-profile-exception/WeberProfileError.js";

export class AuthorsNovelsRepository extends DocumentClient {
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

  async getAuthorsNovelsTableSchema(project) {
    const ex = new CloudFlareException({
      operation: "getAuthorsNovelsTableSchema",
    });
    ex.toToast({ ...ex.to() });
    const result = await this.#profile.GET(
      `/api/v1/project?projectName=${project}`,
    );
    WeberProfileError.hideNode();
    return result;
  }

  async getAllAuthors(endpoint, method) {
    const ex = new RenderAPIException({ operation: "getAllAuthors" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async getNovelsByAuthorName(endpoint, method) {
    const ex = new RenderAPIException({ operation: "getNovelsByAuthorName" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async getNovelsByAuthorAndYear(endpoint, method) {
    const ex = new RenderAPIException({
      operation: "getNovelsByAuthorAndYear",
    });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async postAuthorToNovels(endpoint, method, payload) {
    const ex = new RenderAPIException({ operation: "postAuthorToNovels" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.POST(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async postNovelToCollection(endpoint, method, payload) {
    const ex = new RenderAPIException({ operation: "postNovelToCollection" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.POST(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async putNewAuthorNameById(endpoint, method) {
    const ex = new RenderAPIException({ operation: "putNewAuthorNameById" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.PUT(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async putNovelData(endpoint, method, payload) {
    const ex = new RenderAPIException({ operation: "putNovelData" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.PUT(endpoint, method, {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async deleteAuthor(endpoint, method) {
    const ex = new RenderAPIException({ operation: "deleteAuthor" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.DELETE(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  async deleteNovel(endpoint, method) {
    const ex = new RenderAPIException({ operation: "deleteNovel" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.DELETE(endpoint, method);
    WeberProfileError.hideNode();
    return result;
  }

  getAuthorsNovelsTablesFromDataBase(database) {
    return super.GET(database, (db) => {
      const authorsTable = db.children.authors.firstChild;
      const novelsTable = db.children.novels.firstChild;
      const authorsHead = authorsTable.children.thead.firstChild;
      const novelsHead = novelsTable.children.thead.firstChild;
      const authorsHeadRow = authorsHead.children;
      const novelsHeadRow = novelsHead.children;
      return { authorsTable, novelsTable, authorsHeadRow, novelsHeadRow };
    });
  }
}
