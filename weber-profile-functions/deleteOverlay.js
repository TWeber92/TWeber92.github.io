import { Application } from "../src/Application.js";

export const handler = async (e) => {
  let responseBody;
  const { projectController } = Application.controllers;
  const req = { body: {} };
  const res = { obj: (data) => (responseBody = data) };
  const overlay = e.target.closest("#overlay, #staging");
  if (overlay) overlay.hidden = true;
  if (overlay.dataset?.for) {
    req.body.project = overlay.dataset.for;
    await projectController.getProjectFormFromEntity(req, res);
    responseBody.reset()
  }
};
