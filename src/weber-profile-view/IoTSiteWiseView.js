import { handler as postProject } from "../../weber-profile-functions/postProjectView.js";
import { handler as updateIoTSitewise } from "../../weber-profile-functions/updateSiteWiseView.js";

export class IoTSiteWiseView {
  #tree;
  #line;
  #staging;
  #lines;
  #assets;
  #machine;
  #overlay;
  #tiles;
  #node;
  #edge;
  #back;
  #controls;
  #history;
  #aggregate;
  #visual;
  #summary;
  #details;
  #actions;
  constructor(data) {
    this.#html = data;
  }

  get routes() {
    const routes = new Map();
    const actions = [
      "iot-sitewise/active/CHILD1",,
    ];
    for (const action of actions) {
      routes.set(`#/project/${action}`, [postProject, updateIoTSitewise]);
    }
    return routes;
  }

  set #html(data) {
    this.#staging = `<div id="staging" data-project="iot-sitewise"></div>`;
    this.#assets = `
                <form id="assets" name="iot-sitewise"></form>`;
    this.#overlay = `
            <div id="overlay" data-for="iot-sitewise">
              <button id="close">X</button>
            </div>`;
    this.#lines = `
                <div id="lines">
                  <button id="line"></button>
                </div>
              `;
    this.#line = `
            <label id="parent">
              <input type="radio" 
              id="line"
              name="equipment" 
              value="${data.name}" 
              data-id="${data.id}" 
              class="status-${data.status}">
              <span>${data.name}<br>${data.status === 1 ? "Active" : "Maintenance"}</span>
            </label>`;

    this.#machine = `
            <label id="child">
              <input id="machine" 
              type="radio" 
              name="equipment" 
              value="" data-id=""
              class="status-${data.status}">
              <span></span>
            </label>`;
    this.#actions = `
              <div id="actions">
                  <select id="actions" required name="actions">
                    <option value="" 
                    disabled 
                    selected hidden>ACTIONS</option>
                  </select>
                  <select id="depth" required name="depth">
                    <option value="" 
                    disabled 
                    hidden>DEPTH</option>
                  </select>
               </div>`;
    this.#controls = `
              <form id="controls" name="iot-sitewise">
                <label>
                  <span>Property</span>
                  <select
                    id="propertyNames"
                    name="propertyNames"
                    required>
                  </select>
                  <span class="error" hidden></span>
                </label>
                <label>
                  <span>Start Date</span>
                  <input
                    id="startDate"
                    name="startDate"
                    type="date"
                    required>
                  <span class="error" hidden></span>
                </label>
                <label>
                  <span>End Date</span>
                  <input
                    id="endDate"
                    name="endDate"
                    type="date"
                    required>
                  <span class="error" hidden></span>
                </label>
                <button name="apply" type="submit">
                  Apply
                </button>
              </form>`;
    this.#history = `
                <div id="history">
                  <label>
                    <span>Max Results</span>
                    <input
                      id="maxResults"
                      name="maxResults"
                      type="number"
                      min="1"
                      max="100"
                      value="20">
                    <span class="error" hidden></span>
                  </label>
                  <label>
                    <span>Qualities</span>
                    <select id="qualities" name="qualities"></select>
                    <span class="error" hidden></span>
                  </label>
                  <label>
                    <span>Order</span>
                    <select id="ordering" name="ordering"></select>
                    <span class="error" hidden></span>
                  </label>
                </div>`;
    this.#aggregate = `
                <div id="aggregate">
                  <label>
                    <span>Interval</span>
                    <select id="intervals" name="intervals"></select>
                    <span class="error" hidden></span>
                  </label>
                  <label>
                    <span>Aggregate Type</span>
                    <select id="aggregates" name="aggregates"></select>
                    <span class="error" hidden></span>
                  </label>
                </div>`;
    this.#visual = `
              <div id="visual">
                <span id="unit">°F</span>
                <div id="plotFrame">
                  <div id="yAxis" aria-hidden="true">
                    <span id="y-max"></span>
                    <span id="y-mid"></span>
                    <span id="y-min"></span>
                  </div>
                  <div id="plotArea">
                    <svg id="chart" viewBox="0 0 400 100" preserveAspectRatio="none">
                      <g id="grid"></g>
                      <g id="series">
                        <polyline />
                      </g>
                    </svg>
                  </div>
                  <div id="xAxis" aria-hidden="true">
                    <span id="x-start"></span>
                    <span id="x-mid"></span>
                    <span id="x-end"></span>
                  </div>
                </div>
              </div>`;
    this.#summary = `
              <div id="summary">
                <div id="metric">
                  <span id="label"></span>
                  <span id="value"></span>
                </div>
              </div>`;
    this.#details = `
              <details id="details">
                <summary>
                  Dataset Information
                </summary>
                <div id="attribute">
                  <div id="row">
                    <span id="label"></span>
                    <span id="value"></span>
                  </div>
                </div>
              </details>`;
    this.#tiles = `
            <div id="tiles" data-project="iot-sitewise">
              <label id="tile" class="tile">
                <input id="tileFlip" type="checkbox" />
                <span id="tileFront">
                  <span id="tileName"></span>
                  <span>
                    <span id="tileValue"></span>
                    <small id="tileUnit"></small>
                  </span>
                  <svg id="tileBar" viewBox="0 0 100 8" preserveAspectRatio="none">
                    <rect id="zoneOk" y="2" height="4"></rect>
                    <rect id="zoneWarn" y="2" height="4"></rect>
                    <rect id="zoneCrit" y="2" height="4"></rect>
                    <rect id="marker" y="0" width="1.5" height="8"></rect>
                  </svg>
                  <span id="tileMeta"></span>
                </span>
                <span id="tileBack">
                  <span data-field=""></span>
                </span>
                <button id="tileDrill" type="button" data-project="iot-sitewise" data-drill></button>
              </label>
            </div>`;
    this.#tree = `
            <div id="treeFrame">
              <svg id="treeSvg" role="tree" aria-label="Asset Hierarchy Tree">
                <g id="treeEdges"></g>
                <g id="treeNodes"></g>
              </svg>
            </div>`;
    this.#node = `
                <g id="asset" class="tree-node" data-id="" data-name="">
                  <rect id="node" class="node-box" rx="4" ry="4"></rect>
                  <text class="node-title"></text>
                  <text class="node-meta"></text>
                  <title></title>
                </g>`;
    this.#back = `<button id="back" data-name="iot-sitewise" type="button">←</button>`;
    this.#edge = `<path id="edge" />`;
  }
  #to() {
    return {
      tree: this.#tree,
      staging: this.#staging,
      lines: this.#lines,
      assets: this.#assets,
      machine: this.#machine,
      overlay: this.#overlay,
      tiles: this.#tiles,
      node: this.#node,
      edge: this.#edge,
      line: this.#line,
      controls: this.#controls,
      history: this.#history,
      aggregate: this.#aggregate,
      visual: this.#visual,
      summary: this.#summary,
      details: this.#details,
      actions: this.#actions,
      back: this.#back,
    };
  }

  static from(data) {
    return new IoTSiteWiseView(data).#to();
  }
}
