import { IoTSiteWiseDTO } from "../weber-profile-dto/IoTSiteWiseDTO.js";
import { SiteWiseDTO } from "../weber-profile-dto/SiteWiseDTO.js";
import { IoTSiteWise } from "../weber-profile-entity/IoTSiteWise.js";
import {
  IoTSiteWiseActions,
  IoTSiteWiseEndpoints,
  IoTSiteWiseHistoryDefaults,
  IoTSiteWisePropertyMetadata,
  IoTSiteWiseThresholds,
} from "../weber-profile-enum/IoTSiteWiseActions.js";
import {
  IoTSiteWiseChildren,
  IoTSiteWiseLines,
} from "../weber-profile-enum/IoTSiteWiseAssets.js";
import { IoTSiteWiseView } from "../weber-profile-view/IoTSiteWiseView.js";
import { ProjectView } from "../weber-profile-view/ProjectView.js";
import { ProjectService } from "./ProjectService.js";

export class IoTSiteWiseService extends ProjectService {
  constructor(repo, pRepo) {
    super(pRepo);
    this.#repo = repo;
  }

  #repo;
  async getAssetPropertyAggregateValues(assetId, key, isMachine, payload) {
    const {
      propertyOptions,
      aggregates,
      interval,
      intervals,
      startDate,
      endDate,
      aggregateTypes,
    } = IoTSiteWiseHistoryDefaults;
    const propertyNames = propertyOptions(isMachine);
    const project = super.getProjectFromEntity(key);
    const clientForm = project[key];
    assetId = assetId || clientForm.assetIds.value;
    const dashboard = project.dashboard;
    payload = !payload.interval //default run
      ? {
          assetId,
          interval,
          aggregateTypes,
          endTime: endDate,
          startTime: startDate,
          propertiesNeeded: [propertyNames[0]],
        }
      : { assetId, ...payload };
    const result = JSON.parse(await this.#repo.getPropertyAggregates(payload));
    const response = super.handleTerminal(key, result);
    if (response.success) {
      const propertyName = Object.keys(result)[0];
      const meta = IoTSiteWisePropertyMetadata[propertyName];
      const buckets = result[propertyName];
      const preferredOrder = aggregates;
      const points = buckets
        .map((bucket) => {
          const aggKey = preferredOrder.find((k) => bucket.values[k] != null);
          const value = Number(bucket.values[aggKey]) ?? NaN;
          const time = new Date(bucket.timestamp * 1000).toLocaleDateString(
            "en-US",
          );
          return { time, value };
        })
        .filter((pt) => Number.isFinite(pt.value));
      const valObjs = points.map((pt) => pt.value);
      const sum = valObjs.reduce((a, b) => a + b, 0);
      const dto = IoTSiteWiseDTO.from({
        sum,
        meta,
        points,
        valObjs,
        buckets,
        propertyName,
        aggregates: [
          ...new Set(
            buckets.flatMap((bucket) => {
              const vals = bucket.values;
              const preferred = preferredOrder.filter((k) => vals[k] != null);
              return preferred.length > 0 ? preferred : Object.keys(vals);
            }),
          ),
        ],
      });
      const { overlay, controls, aggregate, visual, summary, details, node } =
        IoTSiteWiseView.from({});
      const nodes = super.getProjectPartsWithHtml(
        overlay + controls + aggregate + visual + summary + details + node,
      );
      this.#handleOverlay(
        dto,
        nodes,
        dashboard,
        nodes.aggregate,
        dto.to().details.aggregate,
        {
          propertyNames,
          aggregates,
          intervals,
        },
      );
    } else return response;
  }
  async getAssetPropertyHistoricalValues(assetId, key, isMachine, payload) {
    const {
      propertyOptions,
      qualities,
      ordering,
      timeOrdering,
      startDate,
      endDate,
      maxResults,
    } = IoTSiteWiseHistoryDefaults;
    const propertyNames = propertyOptions(isMachine);
    const project = super.getProjectFromEntity(key);
    const clientForm = project[key];
    assetId = assetId || clientForm.assetIds.value;
    const dashboard = project.dashboard;
    payload = !payload.maxResults //default run
      ? {
          assetId,
          endDate,
          qualities,
          startDate,
          maxResults,
          timeOrdering,
          propertyNames: [propertyNames[0]],
        }
      : { assetId, ...payload };
    const result = JSON.parse(
      await this.#repo.getAssetPropertyHistoricalValues(payload),
    );
    const response = super.handleTerminal(key, result);
    if (response.success) {
      const meta = IoTSiteWisePropertyMetadata[result[0].propertyName];
      const series = result[0];
      const valObjs = series.values.map(({ value }) => value);
      const sum = valObjs.reduce((a, b) => a + b, 0);
      const points = series.values.map((v) => ({
        time: v.formattedTime,
        value: v.value,
      }));
      const dto = IoTSiteWiseDTO.from({
        meta,
        sum,
        points,
        valObjs,
        ...series,
      });
      const { overlay, controls, history, visual, summary, details, node } =
        IoTSiteWiseView.from({});

      console.log(controls);
      const nodes = super.getProjectPartsWithHtml(
        controls + overlay + history + visual + summary + details + node,
      );

      console.log([...nodes]);
      this.#handleOverlay(
        dto,
        nodes,
        dashboard,
        nodes.history,
        dto.to().details.history,
        {
          propertyNames,
          qualities,
          ordering,
        },
      );
    } else return response;
  }
  #handleOverlay(dto, nodes, db, control, details, dropdowns) {
    console.log(nodes.controls);

    const form = this.#repo.putAssetOverlayOverStaging({
      db,
      nodes,
      control,
      d: details,
      cd: dto.to().chart,
      sd: dto.to().summary,
    });
    Object.entries(dropdowns).forEach(([name, value]) => {
      const options = value.map((o) => super.getOption(o));
      this.#repo.putOptionsInDropDown({
        dropdown: form[name],
        options,
      });
    });
  }

  async getAssetMetricLatestValue(project, assetId, allowedSuffixes) {
    const payload = { assetId, allowed_suffixes: allowedSuffixes };
    const result = JSON.parse(
      await this.#repo.getAssetMetricLatestValue(payload),
    );
    const response = super.handleTerminal(project, result);
    if (response.success) {
      const { drill_actions, state_labels, aggregates } =
        IoTSiteWiseHistoryDefaults;
      const pct = (v, min, max) =>
        Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100));
      const getThreshold = (name) => {
        const key = Object.keys(IoTSiteWiseThresholds).find((k) =>
          name.endsWith(k),
        );
        return key ? IoTSiteWiseThresholds[key] : null;
      };
      const ageLabel = (seconds) => {
        if (seconds < 60) return `${Math.max(0, Math.round(seconds))}s ago`;
        if (seconds < 3600) return `${Math.round(seconds / 60)}m ago`;
        return `${Math.round(seconds / 3600)}h ago`;
      };
      const { overlay, tiles } = IoTSiteWiseView.from({});
      const nodes = super.getProjectPartsWithHtml(overlay + tiles);
      const { dashboard } = super.getProjectFromEntity(project);
      const tileDtos = Object.entries(result).map(([name, reading]) => {
        const { value } = reading;
        const isNumber = typeof value === "number";
        const stateLabel = state_labels[name]?.[value];
        const threshold = isNumber ? getThreshold(name) : null;
        const drillSuffix = Object.keys(drill_actions).find((s) =>
          name.endsWith(s),
        );
        const drill =
          isNumber && !stateLabel && drillSuffix
            ? drill_actions[drillSuffix]
            : null;
        const bar = threshold
          ? IoTSiteWise.from({ pct, value, ...threshold }).to().bar
          : null;
        return {
          bar,
          drill,
          id: assetId,
          value: stateLabel ?? String(value),
          ...IoTSiteWiseDTO.from({ name, ...reading, ageLabel, threshold }).to()
            .tile,
        };
      });
      this.#repo.putTilesInOverlay({
        dashboard,
        tiles: nodes.tiles,
        overlay: nodes.overlay,
        dto: { tiles: tileDtos, aggregates },
      });
    } else return response;
  }

  async putIoTSiteWiseProjectInSlide(projectKey, position, slides) {
    const key = projectKey;
    const slide = slides[position];
    const projectCache = this.#repo.entity?.[key];
    if (projectCache)
      return super.putSelectedProjectInSlide(slide, projectCache);
    const { depth, hierarchy } = IoTSiteWiseHistoryDefaults;

    const { dashboard } = ProjectView.from({});
    const { actions } = IoTSiteWiseView.from({});
    const nodes = super.getProjectPartsWithHtml(dashboard + actions);
    const lines = {
      names: Object.values(IoTSiteWiseLines),
      ids: Object.keys(IoTSiteWiseLines),
    };
    super.putProjectInSlide(
      key,
      slide,
      lines.names,
      nodes.dashboard,
      lines.ids,
    ); //first dropdown, last agument is overload
    const form = this.#repo.putSitewiseSelctionsInForm({
      selectors: nodes.actions,
      key,
    });
    Object.entries({
      actions: hierarchy,
      depth,
      assetIds: lines.ids,
    }).forEach(([name, value], i) => {
      const options = value.map((o, oIdx) =>
        super.getOption(o, i === 2 ? lines.ids[oIdx] : null),
      ); //Overloaded
      if (form.depth) form.depth.lastChild.selected = true;
      this.#repo.putOptionsInDropDown({
        dropdown: form[name],
        options,
      });
    });
    this.putDashboardTogether(lines.names, lines.ids, key);
  }

  putLinesBackInStaging(key) {
    const { hierarchy } = IoTSiteWiseHistoryDefaults;
    const lines = {
      names: Object.values(IoTSiteWiseLines),
      ids: Object.keys(IoTSiteWiseLines),
    };
    this.putDashboardTogether(lines.names, lines.ids, key);
    const project = super.getProjectFromEntity(key);
    const form = project[key];
    Object.entries({
      actions: hierarchy,
      assetNames: lines.names,
      assetIds: lines.ids,
    }).forEach(([name, value], i) => {
      const options = value.map((o, oIdx) =>
        super.getOption(o, i !== 0 ? lines.ids[oIdx] : null),
      ); //Overloaded
      if (form.depth) form.depth.lastChild.selected = true;
      this.#repo.putOptionsInDropDown({
        dropdown: form[name],
        options,
      });
    });
    const actions = form.actions;
    actions.disabled = false;
    const action = actions.options.hierarchy;
    action.selected = true;
    form.depth.hidden = false;
  }

  putDashboardTogether(assetNames, assetIds, key) {
    const { staging, lines } = IoTSiteWiseView.from({});
    const nodes = super.getProjectPartsWithHtml(staging + lines);
    this.#repo.putLinesInStaging({
      key,
      staging: nodes.staging,
      lines: nodes.lines,
      names: assetNames,
      ids: assetIds,
    });
  }

  async putLineAssetInStaging(key, id, depth) {
    const project = super.getProjectFromEntity(key);
    const form = project[key];
    const { STAGING } = IoTSiteWiseEndpoints;
    const payload = { parentAssetId: id, hierarchy: depth };
    const result = JSON.parse(
      await this.#repo.getAssetHierarchyById(STAGING, payload),
    );
    const response = super.handleTerminal(key, result);
    if (response.success) {
      const { parent, children } = IoTSiteWiseDTO.from(result).to().assets;
      const props = Object.fromEntries(
        parent.properties.map((p) => [p.propertyName, p.latestValue]),
      );
      const { back, assets, line, machine } = IoTSiteWiseView.from({
        id: parent.id,
        name: parent.name,
        status: props.lineStatus,
      });
      const nodes = super.getProjectPartsWithHtml(
        back + assets + line + machine,
      );
      this.#repo.putEquipmentInStaging({ key, nodes, children });
      const { names, ids } = children.reduce(
        (acc, child) => {
          acc.names.push(child.name);
          acc.ids.push(child.id);
          return acc;
        },
        { names: [parent.name], ids: [parent.id] },
      );
      Object.entries({ assetIds: ids, assetNames: names }).forEach(
        ([name, value]) => {
          const options = value.map((o, i) => super.getOption(o, ids[i]));
          form[name].options[0].selected = true;
          this.#repo.putOptionsInDropDown({
            dropdown: form[name],
            options,
          });
        },
      );
      form.actions.disabled = true;
    } else return response;
  }
  async putActiveAssetInDropdowns(projectKey, assetId) {
    const name = { ...IoTSiteWiseLines, ...IoTSiteWiseChildren }[assetId];
    const form = this.#repo.putSelectedAssetInFocus({
      name,
      id: assetId,
      key: projectKey,
    });
    if (form.checkValidity() && !form.actions.disabled) {
      form.requestSubmit();
      return;
    }
    form.actions.disabled = false;
    const options = Object.keys(IoTSiteWiseActions)
      .slice(1)
      .map((o) => super.getOption(o));
    this.#repo.putOptionsInDropDown({
      dropdown: form.actions,
      options,
    });
  }

  async getAssetHierarchyTree(assetId, projectKey, lineSuffixes) {
    const payload = { assetId, lineSuffixes };
    const result = JSON.parse(await this.#repo.getAssetHierarchyTree(payload));
    const response = super.handleTerminal(projectKey, result);
    if (response.success) {
      const { dashboard } = super.getProjectFromEntity(projectKey);
      const { overlay, tree, node, edge } = IoTSiteWiseView.from({});
      const nodes = super.getProjectPartsWithHtml(overlay + tree + node + edge);
      const hierarchyTree = this.#projectHierarchyTree(result);
      this.#repo.putHierarchyTreeInOverlay({
        nodes,
        db: dashboard,
        ht: hierarchyTree,
      });
    } else return response;
  }
  #projectHierarchyTree(series) {
    let bottom = null;
    const WIDTH = 300; // fixed slide width, matches the template's viewBox
    const { lineD, lineE } = series.parent;
    const childNodes = (series?.children ?? []).map((entry) => {
      const id = entry.child?.id;
      const name = entry.child?.name;
      return {
        id,
        name,
        meta: "machine",
        subHierarchies: (entry.grandchildren ?? []).map((h) => ({
          id: h.id,
          name: h.name,
          meta: "machine",
        })),
      };
    });
    const n = childNodes.length;
    const nodes = [
      IoTSiteWise.from({
        n,
        bottom,
        id: lineD,
        label: lineE,
        meta: "Line ID",
      }).to().parent,
    ];
    const edges = [];
    childNodes.forEach((child, cIdx) => {
      const machine = IoTSiteWise.from({
        n,
        cIdx,
        id: child.id,
        meta: child.meta,
        label: child.name,
      }).to().child;
      nodes.push(machine);
      bottom = machine.bottom;
      edges.push(machine.edge);

      child.subHierarchies.forEach((sub, sIdx) => {
        const machine = IoTSiteWise.from({
          n,
          sIdx,
          cIdx,
          bottom,
          id: sub.id,
          cid: child.id,
          meta: sub.meta,
          label: sub.name,
        }).to().gChild;
        nodes.push(machine);
        bottom = machine.bottom;
        edges.push(machine.edge);
      });
    });
    return {
      nodes,
      edges,
      vb: { width: WIDTH, height: bottom + 16 },
    };
  }
  deleteOverlayFromDashboard(projectKey) {
    this.#repo.deleteOverlayFromDashboard(projectKey);
    // const project = super.getProjectFromEntity(key);
    // const form = project[key];
    // return { form };
  }
}
