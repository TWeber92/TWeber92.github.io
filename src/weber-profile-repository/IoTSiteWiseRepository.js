import { DocumentClient } from "../weber-profile-client/DocumentClient.js";
import {
  RenderAPIException,
  WeberProfileError,
} from "../weber-profile-exception/WeberProfileError.js";

export class IoTSiteWiseRepository extends DocumentClient {
  constructor(view, render) {
    super();
    this.#entity = view.entity;
    this.#render = render;
  }

  #entity;
  #render;

  get entity() {
    return this.#entity;
  }
  async getPropertyAggregates(payload) {
    const ex = new RenderAPIException({ operation: "getPropertyAggregates" });
    ex.toToast({ ...ex.to() });
    const endpoint = "/api/property/agg";
    const result = await this.#render.GET(endpoint, "POST", {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async getAssetHierarchyById(endpoint, payload) {
    const ex = new RenderAPIException({ operation: "getAssetHierarchyById" });
    ex.toToast({ ...ex.to() });
    const result = await this.#render.GET(endpoint, "POST", {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async getAssetMetricLatestValue(payload) {
    console.log(payload);

    const ex = new RenderAPIException({
      operation: "getAssetMetricLatestValue",
    });
    ex.toToast({ ...ex.to() });
    const endpoint = "/api/asset/metric/lat-val";
    const result = await this.#render.GET(endpoint, "POST", {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async getAssetHierarchyTree(payload) {
    const ex = new RenderAPIException({ operation: "getAssetHierarchyTree" });
    ex.toToast({ ...ex.to() });
    const endpoint = "/api/asset/hierarchy";
    const result = await this.#render.GET(endpoint, "POST", {}, payload);
    WeberProfileError.hideNode();
    return result;
  }

  async getAssetPropertyHistoricalValues(payload) {
    const ex = new RenderAPIException({
      operation: "getAssetPropertyHistoricalValues",
    });
    ex.toToast({ ...ex.to() });
    const endpoint = "/api/asset/prop/hist/val";
    const result = await this.#render.GET(endpoint, "POST", {}, payload);
    WeberProfileError.hideNode();
    return result;
  }
  async getChildAssets(endpoint, method) {
    return await this.#render.GET(endpoint, method);
  }

  putLinesInStaging(context) {
    super.PUT(context, ({ key, staging, lines, names, ids }) => {
      const project = this.#entity[key].children;
      const depth = project[key].depth.value;
      const hierarchy = project[key].actions.lastChild;
      hierarchy.selected = true;
      const dashboard = project.dashboard;
      const ul = lines.firstChild;
      const equipment = names.map((n, i) => {
        const li = ul.firstChild.cloneNode(true);
        const line = li.firstChild;
        const base = line.href;
        line.href = `${base}?assetIds=${ids[i]}&depth=${depth}&actions=${hierarchy.value}`;
        line.textContent = n;
        return li;
      });
      ul.replaceChildren(...equipment);
      staging.append(ul);
      dashboard.replaceChildren(staging);
    });
  }
  putEquipmentInStaging(context) {
    super.PUT(context, ({ key, nodes, children }) => {
      const { back, assets, line, machine } = nodes;
      const project = this.#entity[key];
      const dashboard = project.children.dashboard;
      const staging = dashboard.firstChild;
      staging.replaceChildren(back, assets);
      const machines = children.flatMap((c) => {
        const clone = machine.cloneNode(true);
        clone.htmlFor = c.name;
        const span = clone.lastChild;
        const equipment = clone.children.radio;
        equipment.id = c.name;
        equipment.value = c.id;
        equipment.dataset.id = c.id;
        span.textContent = c.name;
        return [clone];
      });
      assets.append(line, ...machines);
      project.children[key].depth.hidden = true;
    });
  }
  putOptionsInDropDown(context) {
    super.PUT(context, ({ dropdown, options }) => {
      const placeholder = dropdown.firstChild;
      if (placeholder) {
        dropdown.replaceChildren(placeholder, ...options);
        placeholder.selected = true;
      } else dropdown.append(...options);
    });
  }

  putAssetOverlayOverStaging(context) {
    return super.PUT(context, ({ sd, cd, d, db, control, nodes }) => {
      console.log(nodes);

      const { overlay, controls, visual, summary, details } = nodes;
      db.children.overlay?.remove();
      controls.lastChild.before(control);
      overlay.append(controls, visual, summary, details);
      db.append(overlay);
      this.putAssetSummary({ summary, data: sd });
      this.putAssetChart({ visual, data: cd });
      this.putAssetDetails({ details, data: d });
      overlay.show();
      return controls;
    });
  }
  putAssetSummary({ summary, data }) {
    const fragment = document.createDocumentFragment();
    const metric = summary.firstChild;
    data.metrics.forEach(([text, number]) => {
      const clone = metric.cloneNode(true);
      const { label, value } = clone.children;
      label.textContent = text;
      value.textContent = Number.isFinite(number)
        ? `${number.toFixed(2)} ${data.unit}`
        : `--${data.unit}`;
      fragment.append(clone);
    });
    summary.replaceChildren(fragment);
  }
  putAssetChart({ visual, data }) {
    const pointsData = data.points;
    const { unit, plotFrame } = visual.children;
    const { yAxis, plotArea, xAxis } = plotFrame.children;
    const chart = plotArea.firstChild;
    const { series } = chart.children;
    unit.textContent = data.unit;
    const polyline = series.firstChild;
    const values = data.points.map((p) => p.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const mid = (min + max) / 2;
    const range = Math.max(max - min, 1);
    const [yMaxEl, yMidEl, yMinEl] = yAxis.children;
    const fmtVal = (n) => (Number.isFinite(n) ? n.toFixed(1) : "--");
    yMaxEl.textContent = fmtVal(max);
    yMidEl.textContent = fmtVal(mid);
    yMinEl.textContent = fmtVal(min);
    const [xStartEl, xMidEl, xEndEl] = xAxis.children;
    const midIndex = Math.floor((pointsData.length - 1) / 2);
    const fmtDate = (rawTime) => {
      if (!rawTime) return "--";
      const datePart = String(rawTime).split(" ")[0];
      return datePart || String(rawTime);
    };
    xStartEl.textContent = fmtDate(pointsData[0]?.time);
    xMidEl.textContent = fmtDate(pointsData[midIndex]?.time);
    xEndEl.textContent = fmtDate(pointsData[pointsData.length - 1]?.time);
    const { width, height } = chart.viewBox.baseVal;
    const denom = Math.max(pointsData.length - 1, 1);
    const points = pointsData
      .map((point, index) => {
        const x = pointsData.length === 1 ? width / 2 : (index / denom) * width;
        const y = height - ((Number(point.value) - min) / range) * height;
        return `${x},${y}`;
      })
      .join(" ");
    polyline.setAttribute("points", points);
  }
  putAssetDetails({ details, data }) {
    const attribute = details.children.attribute;
    const row = attribute.firstChild;
    const fragment = document.createDocumentFragment();
    Object.entries(data).forEach(([label, value]) => {
      const clone = row.cloneNode(true);
      clone.children.label.textContent = label;
      clone.children.value.textContent = value;
      fragment.append(clone);
    });
    attribute.replaceChildren(fragment);
  }
  putHierarchyTreeInOverlay(context) {
    super.PUT(context, ({ db, nodes, ht }) => {
      const { overlay, treeFrame, asset, edge } = nodes;
      const base = asset.href;
      overlay.append(treeFrame);
      const svgTree = treeFrame.firstChild;
      const { width, height } = ht.vb;
      svgTree.setAttribute("viewBox", `0 0 ${width} ${height}`);
      const [edgesLayer, nodesLayer] = svgTree.children;
      edgesLayer.replaceChildren();
      nodesLayer.replaceChildren();
      for (const seg of ht.edges) {
        //DomParser does not parse as svg content
        edgesLayer.insertAdjacentHTML("beforeend", edge.outerHTML);
        const pathEl = edgesLayer.lastChild;
        pathEl.setAttribute("d", seg.d);
        pathEl.dataset.tier = String(seg.tier);
        edgesLayer.append(pathEl);
      }
      for (const item of ht.nodes) {
        asset.href = `${base}?assetIds=${item.id}&reFocus=true`;
        nodesLayer.insertAdjacentHTML("beforeend", asset.outerHTML);
        const gEl = nodesLayer.lastChild.firstChild; // <a> > <g class="tree-node">
        gEl.dataset.id = item.id;
        gEl.dataset.tier = String(item.tier);
        const [rect, titleText, metaText] = gEl.children;
        rect.setAttribute("x", String(item.x));
        rect.setAttribute("y", String(item.y));
        rect.setAttribute("width", String(item.width));
        rect.setAttribute("height", String(item.height));
        titleText.setAttribute("x", String(item.x + 10));
        titleText.setAttribute("y", String(item.y + 15));
        titleText.textContent = item.label;
        metaText.setAttribute("x", String(item.x + 10));
        metaText.setAttribute("y", String(item.y + 28));
        metaText.textContent = item.sublabel;
        gEl.lastChild.textContent = item.detail;
      }
      db.children.overlay?.remove();
      db.append(overlay);
      overlay.show();
    });
  }

  putSitewiseSelctionsInForm(context) {
    return super.PUT(context, ({ selectors, key }) => {
      const project = this.#entity[key].children;
      const form = project[key];
      const { body, button, rest, endpoint } = form;
      body[0].hidden = true;
      button.hidden = true;
      rest.firstChild.textContent = "Assets";
      rest.firstChild.selected = true;
      rest.name = "assetNames";
      endpoint.firstChild.textContent = "Asset IDs";
      endpoint.firstChild.selected = true;
      endpoint.name = "assetIds";
      rest.after(...selectors.children);
      return form;
    });
  }

  putSelectedAssetInFocus(context) {
    return super.PUT(context, ({ key, name, id }) => {
      const project = this.#entity[key].children;
      const dashboard = project.dashboard.children;
      const assets = dashboard.staging.children.assets;
      const form = project[key];
      const { assetNames, assetIds } = form;
      [...assetNames.options, ...assetIds.options].forEach((o) => {
        if (o.name === name || o.dataset.id === id) o.selected = true;
      });
      if (assets)
        [...assets?.radio].forEach((r) => {
          if (r.dataset.id === id) r.checked = true;
        });
      return form;
    });
  }

  deleteOverlayFromDashboard(projectKey) {
    return super.DELETE(projectKey, (key) => {
      // const treeSvg = g.ownerSVGElement;
      // const treeFrame = treeSvg.parentNode;
      // const overlay = treeFrame.parentNode;
      const project = this.#entity[key].children;
      const dashboard = project.dashboard.children;
      dashboard.overlay?.close();
      // return overlay.dataset.for;
    });
  }

  #labelize = (type) =>
    type
      .replace(/_/g, " ")
      .replace(/(?<=[a-z])(?=[A-Z])/g, " ")
      .replace(/\b\w/g, (n) => n.toUpperCase());

  putTilesInOverlay(context) {
    super.PUT(context, ({ dashboard, overlay, tiles, dto }) => {
      const template = tiles.firstChild;
      const fragment = document.createDocumentFragment();
      for (const t of dto.tiles) {
        const clone = template.cloneNode(true);
        const { tileFront, tileBack, drill } = clone.children;
        const [tileName, valueWrap, tileBar, tileMeta] = tileFront.children;
        const { tileValue, tileUnit } = valueWrap.children;
        const { front, back } = t;
        clone.dataset.property = front.property;
        clone.dataset.status = front.status;
        clone.dataset.quality = front.quality;
        // Front face
        tileValue.textContent = t.value;
        tileName.textContent = front.label;
        tileUnit.textContent = front.unit;
        tileMeta.textContent = front.age;
        if (t.bar) this.#drawBar(tileBar, t.bar);
        else tileBar?.remove();
        //Back Face
        back.value = t.value;
        this.#renderBackEntries(tileBack, back);
        if (t.drill) {
          const toDate = (ms) => new Date(ms).toLocaleDateString("en-CA");
          const anchor = new Date(back.readingTime);
          const anchorMs = anchor.getTime();
          const windowMs = 24 * 60 * 60 * 1000; //24h x 60m x 60s x 1000ms
          const [base] = drill.href.split("?");
          const params = new URLSearchParams({
            intervals: t.drill.interval,
            propertyNames: front.property,
            qualities: front.quality,
            startDate: toDate(anchorMs - windowMs),
            endDate: toDate(anchorMs + windowMs),
            aggregates: dto.aggregates[0],
            maxResults: "20",
            ordering: "DESCENDING",
            assetIds: t.id,
            actions: this.#labelize(t.drill.type),
          });
          drill.href = `${base}?${params}`;
          // drill.dataset.drill = JSON.stringify(t.drill);
          // drill.dataset.propertyName = front.property;
          // drill.dataset.qualities = front.quality;
          // drill.dataset.readingTime = back.readingTime;
          // drill.dataset.aggregates = dto.aggregates[0];
          // tileDrill.dataset.intervals = dto.intervals[-1]
          drill.textContent = this.#labelize(t.drill.type);
          tileBack.append(drill);
        } else drill.remove();
        fragment.append(clone);
      }
      tiles.replaceChildren(fragment);
      overlay.append(tiles);
      dashboard.children.overlay?.remove();
      dashboard.append(overlay);
      overlay.show();
    });
  }

  #renderBackEntries(tileBack, back) {
    const rowTemplate = tileBack.firstChild;
    const rows = document.createDocumentFragment();
    for (const [key, value] of Object.entries(back)) {
      const row = rowTemplate.cloneNode(true);
      row.dataset.field = key;
      const formatted = value != null && value !== "" ? value : "--";
      row.textContent = `${this.#labelize(key)}: ${formatted}`;
      rows.append(row);
    }
    tileBack.replaceChildren(rows);
  }

  #drawBar(svg, { zones, marker }) {
    const barGraph = svg.children;
    for (const [id, [from, to]] of Object.entries(zones)) {
      const rect = barGraph[id];
      rect.setAttribute("x", String(from));
      rect.setAttribute("width", String(to - from));
    }
    barGraph.marker.setAttribute("x", String(marker));
  }
}
