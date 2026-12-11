import { handler as postProject } from "../../weber-profile-functions/postProjectView.js";

export class ProjectView {
  #project;
  #overlay;
  #terminal;
  #table;
  #th;
  #tr;
  #td;
  #client;
  #option;
  #dashboard;
  #entity;
  constructor(data) {
    this.#entity = {};
    this.#html = data;
  }

  get routes() {
    const routes = new Map();
    const paths = [
      // "coin-api",
      "cab-booking",
      "maven-library",
      "authors-novels",
      "spring-security",
      "iot-sitewise",
    ];
    for (const slug of paths) {
      routes.set(`#/project/${slug}/active`, [postProject]);
    }
    return routes;
  }

  get entity() {
    return this.#entity;
  }

  set #html(data) {
    this.#project = `
                <div id="projectSlide" hidden></div>`;
    this.#dashboard = `
                <div id="dashboard"></div>`;
    this.#overlay = `
                <div id="overlay" data-for="iot-sitewise">
                  <button id="close">X</button>
                </div>`;
    this.#terminal = `
                <details id="terminal">
                  <summary>View Raw API Response</summary>
                  <pre id="output"><code>// Waiting...</code></pre>
                </details>`;
    this.#table = `
                <div id="database">
                  <div class="table">
                    <table id="table">
                      <thead id="thead">
                        <tr><th></th></tr>
                      </thead>
                      <tbody id="tbody">
                        <tr><td></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>`;
    this.#client = `
                <form id="project-form" name="${data.key}">
                    <div id="auth" hidden>
                      <label>
                        <span>Username</span>
                        <input type="text" name="username" value="smith" />
                      </label>
                      <label>
                        <span>Password</span>
                        <input type="password" name="password" value="smith123" />
                      </label>
                    </div>
                    <div id="controls">
                      <select id="rest" required name="rest">
                        <option value="" 
                        disabled 
                        selected hidden>METHOD</option>
                      </select>
                      <select id="endpoint" required name="endpoint">
                        <option value="" 
                        disabled 
                        selected hidden>Endpoint</option>
                      </select>
                      <input name="parameter" type="text" placeholder="{id}" hidden />
                      <button id="body" type="button">Body</button>
                      <button name="button" type="submit">submit</button>
                    </div>
                    <div id="textarea" hidden>
                      <textarea name="body" placeholder="Enter raw JSON here...">
                      </textarea>
                    </div>
                </form>`;
    this.#option = `
                <option id="option"></option>`;
    
  }

  #to() {
    return {
      project: this.#project,
      terminal: this.#terminal,
      table: this.#table,
      th: this.#th,
      tr: this.#tr,
      td: this.#td,
      client: this.#client,
      option: this.#option,
      dashboard: this.#dashboard,
      overlay: this.#overlay,
    };
  }
  static from(data) {
    return new ProjectView(data).#to();
  }
}
