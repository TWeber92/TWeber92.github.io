import { DocumentStore } from "../DocumentStore.js";

export class HeaderView {
  #headerContext;
  #headerBtns;

  constructor(data) {
    this.#html = data;
  }

  get entity() {
    return { header: this.#getHeaderElement() };
  }

  #getHeaderElement() {
    return document.body.appendChild(
      DocumentStore.createHeaderElement({
        id: "header",
        className: "doc-header",
      }).node,
    );
  }

  set #html(_) {
    this.#headerContext = `
                <h3 id="title">Rad Tad</h3>
                <nav id="menu" 
                     class="nav-desktop"
                     popover
                     aria-label="Main navigation">
                     <ul></ul></nav>
                <button id="hamburger" 
                        type="button" 
                        popovertarget="menu" 
                        aria-label="Toggle menu">🍔</button>`;
    this.#headerBtns = `
                <li id="about" class="nav-entry">
                  <a href="#/page/about" data-nav-item class="nav-item">
                    <span aria-hidden="true">👤</span>
                    <span>About</span>
                  </a>
                </li>
                <li id="contact" class="nav-entry">
                  <a href="#/page/contact" data-nav-item class="nav-item">
                    <span aria-hidden="true">📧</span>
                    <span>Contact</span>
                  </a>
                </li>
                <li id="projects" class="nav-entry">
                  <a href="#/page/projects" data-nav-item class="nav-item">
                    <span aria-hidden="true">🈸</span>
                    <span>Projects</span>
                  </a>
                </li>`;
  }

  #to() {
    return {
      headerContext: this.#headerContext,
      headerBtns: this.#headerBtns,
    };
  }
  static from(data) {
    return new HeaderView(data).#to();
  }
}
