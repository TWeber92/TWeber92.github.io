export class Page {
  #article;
  #header;
  #footer;
  #icon;

  constructor(data) {
    this.#article = data.article;
    // this.#header = data.header;
    // this.#footer = data.footer;
    // this.#icon = data.icon;
  }

  to() {
    return {
      article: this.#article,
      // header: this.#header,
      // footer: this.#footer,
      // icon: this.#icon,
    };
  }

  static from(data) {
    return new Page(data);
  }
}
