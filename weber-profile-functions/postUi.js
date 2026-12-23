import { Application } from "../src/Application.js";

export const handler = async (e) => {
  let responseBody;
  const { headerController, carouselController, pageController } =
    Application.controllers;
  const req = { body: {} };
  const res = { obj: (data) => (responseBody = data) };

  await headerController.putContextInHeader(req, res); //args - none
  await carouselController.putCarouselAssemblyinNav(req, res); //args - none
  await pageController.postDialogPageAssembly(req, res); //args - none
  if (window.location.pathname === "/")
    window.history.pushState(null, "", "#/page/about");
};
