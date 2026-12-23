export class PageController {
  constructor(service) {
    this.#service = service;
  }

  #service;

  async postDialogPageAssembly(req, res) {
    await this.#service.postDialogPageAssembly(req);
    res.obj(null);
  }

  putAboutPageOnDisplay(req, res) {
    const { page } = req.body;
  console.log(page);
    const result = this.#service.putAboutPageOnDisplay(page);
    res.obj(result || null);
  }
}
