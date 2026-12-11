export class IoTSiteWise {
  #WIDTH = 300; // fixed slide width, matches the template's viewBox
  #pad = 24; // left/right margin
  #gapX = 16; // space between children in the row
  #rowGap = 44; // space between root and child row
  #subGap = 8; // space between stacked sub-hierarchies
  #indent = 16; // tier-2 indent under its child
  #nodeH = 48;
  #subH = 24;
  #rootW = 148;

  #n;
  #id;
  #cid;
  #label;
  #meta;
  #cIdx;
  #sIdx;
  #bottom;

  #value;
  #min;
  #max;
  #warn;
  #crit;
  #pct;
  #direction;

  #nodeW;
  #w;
  #c;

  #rootX = (this.#WIDTH - this.#rootW) / 2;
  #rootY = 16;
  #rootCx = this.#rootX + this.#rootW / 2;
  #rootBottom = this.#rootY + this.#nodeH;
  #childY = this.#rootBottom + this.#rowGap;
  #midY = this.#rootBottom + this.#rowGap / 2;

  constructor(data) {
    this.#n = data.n;
    this.#cIdx = data.cIdx;
    this.#sIdx = data.sIdx;
    this.#id = data.id;
    this.#cid = data.cid;
    this.#label = data.label;
    this.#meta = data.meta;
    this.#bottom = data.bottom;
    //bar
    this.#value = data.value;
    this.#min = data.min;
    this.#max = data.max;
    this.#warn = data.warn;
    this.#crit = data.crit;
    this.#pct = data.pct;
    this.#direction = data.direction;
  }

  #shortId = (id, head = 8, tail = 8) =>
      `${id?.slice(0, head)}…${id?.slice(-tail)}`;

  get #base() {
    return {
      id: this.#id,
      detail: this.#id,
      label: this.#label,
      sublabel: `${this.#meta}: ${this.#shortId(this.#id)}`,
    };
  }

  to() {
    this.#nodeW = this.#n
      ? Math.min(
          this.#rootW,
          (this.#WIDTH - this.#pad * 2 - (this.#n - 1) * this.#gapX) / this.#n,
        )
      : this.#rootW;
    this.rowW = this.#n * this.#nodeW + Math.max(0, this.#n - 1) * this.#gapX;
    this.startX = (this.#WIDTH - this.rowW) / 2;
    this.cx = this.startX + this.#cIdx * (this.#nodeW + this.#gapX);
    this.spineX = this.cx + this.#indent / 2;
    this.sx = this.cx + this.#indent;
    this.sy =
      this.#childY +
      this.#nodeH +
      10 +
      this.#sIdx * (this.#subH + this.#subGap);
    this.#w = this.#pct?.(this.#warn, this.#min, this.#max);
    this.#c = this.#pct?.(this.#crit, this.#min, this.#max);
    return {
      parent: {
        ...this.#base,
        x: this.#rootX,
        y: this.#rootY,
        width: this.#rootW,
        height: this.#nodeH,
        tier: 0,
      },
      child: {
        ...this.#base,
        x: this.cx,
        y: this.#childY,
        width: this.#nodeW,
        height: this.#nodeH,
        tier: 1,
        bottom: Math.max(
          this.#bottom || this.#rootBottom,
          this.#childY + this.#nodeH,
        ),
        edge: {
          id: `edge-root-${this.#id}`,
          d: `M ${this.#rootCx} ${this.#rootBottom} V ${this.#midY} H ${this.cx + this.#nodeW / 2} V ${this.#childY}`,
          tier: 1,
        },
      },
      gChild: {
        ...this.#base,
        x: this.sx,
        y: this.sy,
        width: this.#nodeW - this.#indent,
        height: this.#subH,
        tier: 2,
        bottom: Math.max(this.#bottom, this.sy + this.#subH),
        edge: {
          id: `edge-${this.#cid}-${this.#id}`,
          d: `M ${this.spineX} ${this.#childY + this.#nodeH} V ${this.sy + this.#subH / 2} H ${this.sx}`,
          tier: 2,
        },
      },
      bar: {
        zones:
          this.#direction === "above"
            ? {
                zoneOk: [0, this.#w],
                zoneWarn: [this.#w, this.#c],
                zoneCrit: [this.#c, 100],
              }
            : {
                zoneCrit: [0, this.#c],
                zoneWarn: [this.#c, this.#w],
                zoneOk: [this.#w, 100],
              },
        marker: Math.min(
          98.5,
          Math.max(0, this.#pct?.(this.#value, this.#min, this.#max) - 0.75),
        ),
      },
    };
  }
  static from(data) {
    return new IoTSiteWise(data);
  }
}
