import { Application } from "../src/Application.js";

export const handler = async (e) => {
  let responseBody;
  let [, slide, direction] = e.pathName.split("/");
  if (e.params) direction = slide;
  const params = e.params ? Object.fromEntries(e.params) : {};
  const { carouselController } = Application.controllers;
  const req = { body: { index: Number(params.i) } };
  const res = { obj: (data) => (responseBody = data) };

  const router = {
    slide: async () => await carouselController.getCarouselSlides(req, res), //args - none
    next: async () => await carouselController.postNextProjectSlide(req, res), //args - none
    prev: async () =>
      await carouselController.postPreviousProjectSlide(req, res), // args - none
  };

  await router[direction]();
};
