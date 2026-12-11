export class IoTSiteWiseController {
  constructor(service) {
    this.#service = service;
  }

  #service;

  async getAssetHierarchyTree(req, res) {
    const { assetId, project, allowedSuffixes } = req.body;
    const result = await this.#service.getAssetHierarchyTree(
      assetId,
      project,
      allowedSuffixes,
    );
    res.obj(result || null);
  }

  async getAssetPropertyHistoricalValues(req, res) {
    //Default + Override
    const { assetId, project, machine, form } = req.body;
    const {
      propertyNames,
      startDate,
      endDate,
      maxResults,
      qualities,
      ordering,
    } = form;
    const result = await this.#service.getAssetPropertyHistoricalValues(
      assetId,
      project,
      machine,
      !assetId
        ? {
            propertyNames: [propertyNames.value],
            startDate: startDate.value,
            endDate: endDate.value,
            maxResults: Number(maxResults.value) || 20,
            timeOrdering: ordering.value,
            qualities: [qualities.value],
          }
        : null,
    );
    res.obj(result || null);
  }

  async getAssetPropertyAggregateValues(req, res) {
    //Default + Override
    const { assetId, project, machine, form } = req.body;
    const { propertyNames, startDate, endDate, aggregates, intervals } = form;
    console.log(aggregates);
    
    const result = await this.#service.getAssetPropertyAggregateValues(
      assetId,
      project,
      machine,
      !assetId
        ? {
            propertiesNeeded: [propertyNames.value],
            startTime: startDate.value,
            endTime: endDate.value,
            aggregateTypes: [aggregates.value],
            interval: intervals.value,
          }
        : null,
    );
    res.obj(result || null);
  }

  async getAssetMetricLatestValue(req, res) {
    const { project, assetId, allowedSuffixes } = req.body;
    const result = await this.#service.getAssetMetricLatestValue(
      project,
      assetId,
      allowedSuffixes,
    );
    res.obj(result || null);
  }

  async putIoTSiteWiseProjectInSlide(req, res) {
    const { button, carousel } = req.body;
    await this.#service.putIoTSiteWiseProjectInSlide(button, carousel.slides);
    res.obj(null);
  }

  async putLineAssetInStaging(req, res) {
    const { project, depth, assetId } = req.body;
    const result = await this.#service.putLineAssetInStaging(
      project,
      assetId,
      depth,
    );
    res.obj(result || null);
  }

  async putActiveAssetInDropdowns(req, res) {
    const { assetId, project } = req.body;
    const result = await this.#service.putActiveAssetInDropdowns(
      assetId,
      project,
    );
    res.obj(result || null);
  }

  putLinesBackInStaging(req, res) {
    this.#service.putLinesBackInStaging(req.body.project);
    res.obj(null);
  }

  deleteOverlayFromDashboard(req, res) {
    const { element, key } = req.body;
    const result = this.#service.deleteOverlayFromDashboard(element, key);
    res.obj(result);
  }
}
