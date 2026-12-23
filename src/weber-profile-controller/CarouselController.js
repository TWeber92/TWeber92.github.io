export class CarouselController {
  constructor(service) {
    this.#service = service;
  }

  #service;

  getCarouselSlides(req, res) {
    const { project } = req.body;
    const result = this.#service.getCarouselSlides(project);
    res.obj(result || null);
  }
  putCarouselAssemblyinNav(req, res) {
    const result = this.#service.putCarouselAssemblyinNav(req);
    res.obj(result || null);
  }

  postPreviousProjectSlide(req, res) {
    const result = this.#service.postPreviousProjectSlide(req);
    res.obj(result || null);
  }
  postNextProjectSlide(req, res) {
    const result = this.#service.postNextProjectSlide(req);
    res.obj(result || null);
  }
}
