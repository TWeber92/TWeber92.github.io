export class CoinApiController {
  constructor(service) {
    this.#service = service;
  }

  #service;

  async getPasswordResetPin(req, res) {
    const { project, method, endpoint, payload } = req.body;
    const result = await this.#service.getPasswordResetPin(
      project,
      method,
      endpoint,
      payload,
    );
    res.obj(result || null);
  }

  async getAuthenticatedUser(req, res) {
    const { project, method, endpoint } = req.body;
    const result = await this.#service.getAuthenticatedUser(
      project,
      method,
      endpoint,
    );
    res.obj(result || null);
  }
  async getQuarterByStateName(req, res) {
    const { project, method, endpoint, parameter, state } = req.body;
    const result = await this.#service.getQuarterByStateName(
      project,
      method,
      endpoint,
      parameter,
      state,
    );
    res.obj(result || null);
  }

  async postUserSessionLogin(req, res) {
    const { project, method, endpoint, payload } = req.body;
    const result = await this.#service.postNewUserSession(
      project,
      method,
      endpoint,
      payload,
    );
    res.obj(result || null);
  }

  async postNewUserSession(req, res) {
    const { project, method, endpoint, payload } = req.body;
    const result = await this.#service.postNewUserSession(
      project,
      method,
      endpoint,
      payload,
    );
    res.obj(result || null);
  }
  async postUserSessionLogout(req, res) {
    const { project, method, endpoint } = req.body;
    const result = await this.#service.postUserSessionLogout(
      project,
      method,
      endpoint,
    );
    res.obj(result || null);
  }

  async postAllStateQuarters(req, res) {
    const { project, method, endpoint } = req.body;
    const result = await this.#service.postAllStateQuarters(
      project,
      method,
      endpoint,
    );
    res.obj(result || null);
  }

  async putUserCollection(req, res) {
    const { project, method, endpoint, payload } = req.body;
    const result = await this.#service.putUserCollection(
      project,
      method,
      endpoint,
      payload,
    );
    res.obj(result || null);
  }

  async putCoinApiProjectInSlide(req, res) {
    const { project, position, carousel } = req.body;
    const result = await this.#service.putCoinApiProjectInSlide(
      project,
      position,
      carousel.slides,
    );
    res.obj(result || null);
  }

  async putUserPassword(req, res) {
    const { project, method, endpoint, payload } = req.body;
    const result = await this.#service.putUserPassword(
      project,
      method,
      endpoint,
      payload,
    );
    res.obj(result || null);
  }
}
