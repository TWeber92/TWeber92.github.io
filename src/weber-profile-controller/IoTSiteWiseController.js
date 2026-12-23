export class IoTSiteWiseController {
  constructor(service) {
    this.#service = service;
  }

  #service;

  async getAssetHierarchyTree(req, res) {
    const { assetIds, project, allowedSuffixes } = req.body;
    const result = await this.#service.getAssetHierarchyTree(
      assetIds,
      project,
      allowedSuffixes,
    );
    res.obj(result || null);
  }

  async getAssetPropertyHistoricalValues(req, res) {
    //Default + Override
    const {
      assetIds,
      project,
      machine,
      propertyNames,
      startDate,
      endDate,
      maxResults,
      qualities,
      timeOrdering,
    } = req.body;
    const result = await this.#service.getAssetPropertyHistoricalValues(
      assetIds,
      project,
      machine,
      {
        startDate,
        endDate,
        maxResults,
        timeOrdering,
        qualities: [qualities],
        propertyNames: [propertyNames],
      },
    );
    res.obj(result || null);
  }

  async getAssetPropertyAggregateValues(req, res) {
    //Default + Override
    const {
      assetIds,
      project,
      machine,
      propertyNames,
      startTime,
      endTime,
      aggregateTypes,
      interval,
    } = req.body;
    const result = await this.#service.getAssetPropertyAggregateValues(
      assetIds,
      project,
      machine,
      {
        endTime,
        startTime,
        interval,
        propertyNames: [propertyNames],
        aggregateTypes: [aggregateTypes],
      },
    );
    res.obj(result || null);
  }

  async getAssetMetricLatestValue(req, res) {
    const { project, assetIds, allowedSuffixes } = req.body;
    const result = await this.#service.getAssetMetricLatestValue(
      project,
      assetIds,
      allowedSuffixes,
    );
    res.obj(result || null);
  }

  async putIoTSiteWiseProjectInSlide(req, res) {
    const { project, position, carousel } = req.body;
    await this.#service.putIoTSiteWiseProjectInSlide(
      project,
      position,
      carousel.slides,
    );
    res.obj(null);
  }

  async putLineAssetInStaging(req, res) {
    const { assetIds, project, depth } = req.body;
    const result = await this.#service.putLineAssetInStaging(
      project,
      assetIds,
      depth,
    );
    res.obj(result || null);
  }

  async putActiveAssetInDropdowns(req, res) {
    const { project, depth, assetIds } = req.body;
    const result = await this.#service.putActiveAssetInDropdowns(
      project,
      assetIds,
      depth,
    );
    res.obj(result || null);
  }

  putLinesBackInStaging(req, res) {
    const { project } = req.body;
    this.#service.putLinesBackInStaging(project);
    res.obj(null);
  }

  deleteOverlayFromDashboard(req, res) {
    const { project } = req.body;
    const result = this.#service.deleteOverlayFromDashboard(project);
    res.obj(result || null);
  }
}
