import { Application } from "../src/Application.js";
import { TerminalException } from "../src/weber-profile-exception/WeberProfileError.js";
import { handler as postProjectForm } from "./postProjectForm.js";
import { handler as updateSiteWiseView } from "./updateSiteWiseView.js";

export const handler = async (e) => {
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

  const [, , project, position] = e.pathName.split("/");

  const req = { body: { project, position } };
  const res = { obj: (data) => (responseBody = data) };
  await carouselController.getCarouselSlides(req, res);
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

  await router[project]();
  if (responseBody instanceof TerminalException) responseBody.toTerminal();

  if (project === "iot-sitewise" && e.params) updateSiteWiseView(e);
  else if (e.params) postProjectForm(e);
};
