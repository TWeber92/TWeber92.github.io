export class ProjectController {
  constructor(service) {
    this.#service = service;
  }

  #service;

  getProjectFormFromEntity(req, res) {
    const key = req.body.project;
    const result = this.#service.getProjectFromEntity(key);
    res.obj(result[key]);
  }

  putEndpointsInSelection(req, res) {
    const { method, routes, project } = req.body;
    this.#service.putEndpointsInSelection(method, routes, project);
    res.obj(null);
  }
  putInputControlsInClient(req, res) {
    this.#service.putInputControlsInClient(req.body.project, req.body.endpoint);
    res.obj(null);
  }
  putRequiredOnTextarea(req, res) {
    const { textarea } = req.body;
    this.#service.putRequiredOnTextarea(textarea);
    res.obj(null);
  }
  handleTextAreaFormat(req, res) {
    const result = this.#service.handleTextAreaFormat(
      req.body.project,
      req.body.payload,
    );
    res.obj(result);
  }
}
