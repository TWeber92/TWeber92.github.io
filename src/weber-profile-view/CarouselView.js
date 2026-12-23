import { handler as updateCarousel } from "../../weber-profile-functions/updateCarouselView.js";
import { DocumentStore } from "../DocumentStore.js";

export class CarouselView {
  #carousel;
  #active;
  #next;
  #prev;
  #span;
  #buttons;

  constructor(data) {
    this.#html = data;
  }

  get routes() {
    const routes = new Map();
    routes.set("#/slide", [updateCarousel]);
    ["prev", "next"].forEach((slug) =>
      routes.set(`#/slide/${slug}`, [updateCarousel]),
    );
    return routes;
  }

  get entity() {
    return {
      layout: this.#getProjectCarouselLayout(),
      carousel: this.#getCarouselNavElement(),
    };
  }

  #getProjectCarouselLayout() {
    return document.body.appendChild(
      DocumentStore.createDivElement({
        id: "project-layout",
        className: "project-carousel",
      }).node,
    );
  }
  #getCarouselNavElement() {
    //home of track and controls
    return document.body.appendChild(
      DocumentStore.createNavElement({
        id: "carousel-nav",
        className: "carousel-nav",
        ariaLabel: "Project Carousel",
      }).node,
    );
  }

  set #html(_) {
    this.#carousel = `
        <div id="track" class="carousel-track"></div>
        <nav id="controls" class="carousel-controls" aria-label="Slide navigation">
          <a class="carousel-nav" href="#/slide/prev" data-pos="prev" aria-label="Previous slide">‹</a>
          <div class="carousel-dots">
            <a class="dot" href="#/slide/prev" data-pos="prev" aria-label="Slide 1"></a>
            <a class="dot" data-pos="active" aria-label="Slide 2"></a>
            <a class="dot" href="#/slide/next" data-pos="next" aria-label="Slide 3"></a>
          </div>
          <a class="carousel-nav" href="#/slide/next" data-pos="next" aria-label="Next slide">›</a>
        </nav>`;
    this.#active = `
        <div id="active" class="carousel-slide" data-project>
          <div class="slide-card" data-option="active">
          </div>
        </div>`;
    this.#next = `
        <div id="next" class="carousel-slide" data-project>
          <div class="slide-card" data-option="next">
          </div>
        </div>`;
    this.#prev = `
        <div id="prev" class="carousel-slide" data-project>
          <div class="slide-card" data-option="prev">
          </div>
        </div>`;
    this.#buttons = `
        <a id="spring-security" href="#/project/spring-security/active">Spring REST Security</a>
        <a id="authors-novels" href="#/project/authors-novels/active">Spring Novels</a>
        <a id="cab-booking" href="#/project/cab-booking/active">Spring Cab Booking</a>
        <a id="maven-library" href="#/project/maven-library/active">Maven Library</a>
        <a id="coin-api" href="#/project/coin-api/active">Coin API</a>
        <a id="iot-sitewise" href="#/project/iot-sitewise/active">AWS SiteWise</a>
        <a href="/coin-collection-frontend/" target="_blank" rel="noopener noreferrer">Quarter Map Demo</a>`;
  }

  #to() {
    return {
      carousel: this.#carousel,
      active: this.#active,
      next: this.#next,
      prev: this.#prev,
      span: this.#span,
      buttons: this.#buttons,
    };
  }

  static from(data) {
    return new CarouselView(data).#to();
  }
}
