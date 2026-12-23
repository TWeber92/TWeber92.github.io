import { Application } from "../src/Application.js";

export const handler = async (e) => {
  let responseBody;
  const [, , page] = e.pathName.split("/");
  console.log(page);
  
  const { pageController } = Application.controllers;
  const req = { body: { page } };
  const res = { obj: (data) => (responseBody = data) };
  console.log(page);

  const route = {
    about: async () => pageController.putAboutPageOnDisplay(req, res),
    contact: async () => pageController.putContactPageOnDisplay(req, res),
    projects: async () => pageController.putProjectsPageOnDisplay(req, res),
  };

  await route[page]();
  console.log(page);
};
