export class CarouselController {
  constructor(service) {
    this.#service = service;
  }

  #service;

  getCarouselSlides(req, res) {
    const button = req.body.button;
    console.log(button.name);
    
    const result = this.#service.getCarouselSlides(button.name);
    res.obj(result || null);
  }
  putCarouselAssemblyinNav(req, res) {
    console.log("I was first");
    
    const result = this.#service.putCarouselAssemblyinNav(req);
    res.obj(result || null);
  }

  postPreviousProjectSlide(req, res) {
    const result = this.#service.postPreviousProjectSlide(req);
    console.log(result);
    
    res.obj(result || null);
  }
  postNextProjectSlide(req, res) {
    const result = this.#service.postNextProjectSlide(req);
    console.log(result);
    res.obj(result || null);
  }
}
