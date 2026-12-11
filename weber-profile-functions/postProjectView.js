import { Application } from "../src/Application.js";
import { TerminalException } from "../src/weber-profile-exception/WeberProfileError.js";

export const handler = async (e) => {
  console.log(e);
  
  let responseBody;
  const {
    springSecurityController,
    authorsNovelsController,
    cabBookingController,
    mavenLibraryController,
    coinApiController,
    iotSiteWiseController,
    carouselController,
  } = Application.controllers;

  const [, , projectKey, pos] = e.pathName ? e.pathName.split("/") : [];
  const button = e.pathName ? { name: projectKey, dataset: { pos } } : e.target;
  const targetPath = `#/project/${button.name}/active`;
  if (window.location.pathname !== targetPath)
    history.pushState(
      {
        type: e.type,
        tagName: button.tagName,
        id: button.id,
        name: button.name,
        dataset: { pos: button.dataset.pos },
      },
      "",
      targetPath,
    );

  const req = { body: { button } };
  const res = { obj: (data) => (responseBody = data) };
  await carouselController.getCarouselSlides(req, res); //args - none
  req.body.carousel = responseBody.to(); //CarouselDTO obj

  const router = {
    "spring-security": async () =>
      await springSecurityController.putSpringSecurityProjectInSlide(req, res), //args - button, carousel.slides
    "authors-novels": async () =>
      await authorsNovelsController.putAuthorsNovelsProjectInSlide(req, res), //args - button, carousel.slides
    "cab-booking": async () =>
      await cabBookingController.putCabBookingProjectInSlide(req, res), //args - button, carousel.slides
    "maven-library": async () =>
      await mavenLibraryController.putMavenLibraryProjectInSlide(req, res), //args - button, carousel.slides
    "coin-api": async () =>
      await coinApiController.putCoinApiProjectInSlide(req, res), //args - button, carousel.slides
    "iot-sitewise": async () =>
      await iotSiteWiseController.putIoTSiteWiseProjectInSlide(req, res), //args - button, carousel.slides
  };

  await router[button.name]();
  if (responseBody instanceof TerminalException) responseBody.toTerminal();
};
