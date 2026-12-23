import { handler as updatePage } from "../../weber-profile-functions/updatePageView.js";
import { DocumentStore } from "../DocumentStore.js";

export class PageView {
  #article;
  #icon;
  #icons;
  constructor(data) {
    this.#html = data;
  }

  get routes() {
    const routes = new Map();
    const paths = ["about", "contact", "projects"];
    for (const slug of paths) {
      routes.set(`#/page/${slug}`, [updatePage]);
    }
    return routes;
  }

  get entity() {
    return { page: this.#getDialogElement() };
  }

  set icon(data) {
    this.#icon = `<li id="icon-${data.id}" class="marquee-item">
       <span class="marquee-icon" aria-hidden="true">${data.svg}</span>
       <span class="marquee-label">${data.text}</span>
     </li>`;
  }

  #getDialogElement() {
    return document.body.appendChild(
      DocumentStore.createDialogElement({
        id: "page-overlay",
        className: "dialog-page",
      }).node,
    );
  }

  set #html(data) {
    this.#icons = (data.suffixes ?? []).map((sfx, i) => {
      this.icon = { id: sfx, text: sfx, svg: data?.svg[i] };
      return this.#icon;
    });
    this.#article = `
                <article id="article">
                  <header id="header">
                    <hgroup>
                      <h1></h1>
                      <p>Engineering through clear boundaries, explicit contracts, and deliberate architectural decisions.</p>
                    </hgroup>
                    <form method="dialog" aria-label="Overlay controls">
                      <button type="submit" aria-label="Close overlay">X</button>
                    </form>
                  </header>
                  <footer id="footer">
                    <div class="marquee-viewport" aria-label="Technology stack">
                      <ul class="marquee-track" data-loop>
                        ${[...this.#icons, ...this.#icons].join("")}
                      </ul>
                    </div>
                  </footer>
                </article>`;
  }

  #to() {
    return {
      article: this.#article,
    };
  }
  static from(data) {
    return new PageView(data).#to();
  }
}
