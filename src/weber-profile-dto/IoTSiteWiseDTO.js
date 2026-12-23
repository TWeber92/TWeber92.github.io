const STALE_SECONDS = 300;
export class IoTSiteWiseDTO {
  #sum;
  #points;
  #valObjs;

  #propertyName;
  #buckets;
  #meta;
  #aggregates;

  #asset;
  #propertyId;
  #qualities;
  #values;

  #name;
  #value;
  #unit;
  #quality;
  #timestamp;
  #ageLabel;
  #dataType;
  #threshold;

  #parent;
  #children;

  constructor(data) {
    //Shared
    this.#meta = data.meta;
    this.#propertyName = data.propertyName;
    //Summary
    this.#sum = data.sum;
    this.#valObjs = data.valObjs;
    //Chart
    this.#points = data.points;
    //Aggregates
    this.#buckets = data.buckets;
    this.#aggregates = data.aggregates;
    //Details
    this.#asset = data.asset;
    this.#values = data.values;
    this.#qualities = data.qualities;
    this.#propertyId = data.propertyId;
    //tile
    this.#name = data.name;
    this.#unit = data.unit;
    this.#value = data.value;
    this.#quality = data.quality;
    this.#ageLabel = data.ageLabel;
    this.#dataType = data.dataType;
    this.#timestamp = data.timestamp;
    this.#threshold = data.threshold;
    //Assets
    this.#parent = data;
    this.#children = data.children;
  }

  #formatTimestamp(ts) {
    return ts != null ? new Date(ts * 1000).toLocaleString() : "--";
  }

  to() {
    this.count = this.#valObjs?.length;
    this.now = Date.now() / 1000;
    return {
      summary: {
        unit: this.#meta?.unit,
        metrics: [
          ["Latest", this.count ? this.#valObjs?.at(-1) : null],
          ["Average", this.count ? this.#sum / this.count : null],
          ["Min", this.count ? Math.min(...this.#valObjs) : null],
          ["Max", this.count ? Math.max(...this.#valObjs) : null],
        ],
      },
      chart: {
        unit: this.#meta?.unit,
        points: this.#points,
      },
      details: {
        history: {
          assetName: this.#asset?.name,
          propertyName: this.#propertyName,
          propertyId: this.#propertyId,
          quality: this.#qualities?.join(", "),
          observations: this.#values?.length,
          startTime: this.#values?.at(0)?.formattedTime,
          endTime: this.#values?.at(-1)?.formattedTime,
        },
        aggregate: {
          propertyName: this.#propertyName,
          unit: this.#meta?.unit,
          aggregates: this.#aggregates?.join(", "),
          buckets: this.#buckets?.length,
          startTime: this.#formatTimestamp(this.#buckets?.at(0)?.timestamp),
          endTime: this.#formatTimestamp(this.#buckets?.at(-1)?.timestamp),
        },
      },
      tile: {
        front: {
          unit: this.#unit,
          property: this.#name,
          quality: this.#quality,
          status: this.#evaluateStatus(),
          label: this.#name?.replace(/^X\d+\s+/, ""), // trim "X1 "
          age: this.#ageLabel?.(this.now - this.#timestamp),
        },
        back: {
          propertyName: this.#name,
          dataType: this.#dataType,
          unit: this.#unit,
          quality: this.#quality,
          readingTime: this.#formatTimestamp(this.#timestamp),
          status: this.#evaluateStatus?.(),
          threshold: this.#thresholdLabel?.(),
          age: this.#ageLabel?.(this.now - this.#timestamp),
        },
      },
      assets: {
        parent: {
          id: this.#parent?.id,
          name: this.#parent?.name,
          properties: this.#parent?.properties,
        },
        children: this.#children,
      },
    };
  }
  #thresholdLabel() {
    if (!this.#threshold) return "none";
    const { warn, crit, direction } = this.#threshold;
    return `warn ${warn}, crit ${crit} (${direction})`;
  }
  #evaluateStatus() {
    if (this.#quality !== "GOOD") return "uncertain";
    if (this.now - this.#timestamp > STALE_SECONDS) return "stale";
    if (!this.#threshold) return "ok";
    const { warn, crit, direction } = this.#threshold;
    const past =
      direction === "above" ? (t) => this.#value >= t : (t) => this.#value <= t;
    if (past(crit)) return "critical";
    if (past(warn)) return "warning";
    return "ok";
  }

  static from(data) {
    return new IoTSiteWiseDTO(data);
  }
}
