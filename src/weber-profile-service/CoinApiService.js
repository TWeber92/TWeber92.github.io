import { CoinApiDTO } from "../weber-profile-dto/CoinApiDTO.js";
import { CoinApi } from "../weber-profile-entity/CoinApi.js";
import { CoinApiRoutes } from "../weber-profile-enum/CoinApiRoutes.js";
import { CoinApiView } from "../weber-profile-view/CoinApiView.js";
import { ProjectView } from "../weber-profile-view/ProjectView.js";
import { ProjectService } from "./ProjectService.js";

export class CoinApiService extends ProjectService {
  constructor(repo, pRepo, browser) {
    super(pRepo);
    this.#repo = repo;
    this.#browser = browser;
  }

  #repo;
  #browser;
  #SESSION_KEY;

  async getPasswordResetPin(projectKey, method, endpoint, email) {
    const result = await this.#repo.getPasswordResetPin(
      method,
      endpoint,
      email,
    );
    const response = super.handleTerminal(projectKey, result);
    if (!response.success) return response;
  }

  async getAuthenticatedUser(projectKey, method, endpoint) {
    const result = await this.#repo.getAuthenticatedUser(method, endpoint);
    const response = super.handleTerminal(projectKey, result);
    if (!response.success) return response;
    else
      for (const [name, value] of Object.entries(result.collection))
        this.#browser.putLocalStorageByKey(name, value);
  }

  async getQuarterByStateName(projectKey, method, endpoint, stateName, state) {
    endpoint = endpoint.replace("{stateName}", stateName);
    const cached = this.#browser.getSessionStorageByKey(this.#SESSION_KEY);
    const result =
      cached[stateName] ??
      (await this.#repo.getQuarterByStateName(
        method,
        endpoint,
        state.push,
        state.path,
      ));
    const response = super.handleTerminal(projectKey, result);
    if (response.success) {
      const { overlay } = ProjectView.from(result);
      const { coin, details } = CoinApiView.from(result);
      const nodes = super.getProjectPartsWithHtml(overlay + coin + details);
      const entity = CoinApi.from(nodes).to();
      this.#SESSION_KEY = entity.coin.id;
      this.#repo.putStateQuarterOverlayTogether({
        key: projectKey,
        ...entity,
      });
      if (!cached[stateName])
        this.#browser.putNewItemInSessionByKey(
          this.#SESSION_KEY,
          stateName,
          result,
        );
    } else return response;
  }

  async postUserSessionLogin(projectKey, method, endpoint, payload) {
    const result = await this.#repo.postUserSessionLogin(
      method,
      endpoint,
      payload,
    );
    const response = super.handleTerminal(projectKey, result);
    if (response.success) {
      for (const [name, value] of Object.entries(result.collection))
        this.#browser.putLocalStorageByKey(name, value);
      const userDto = CoinApiDTO.from(result).to().user;
      this.#repo.putUserDataInMemberCard({ key: projectKey, ...userDto });
    } else return response;
  }

  async postNewUserSession(projectKey, method, endpoint, payload) {
    const result = await this.#repo.postNewUserSession(
      method,
      endpoint,
      payload,
    );
    const response = super.handleTerminal(projectKey, result);
    if (response.success) {
      for (const [name, value] of Object.entries(result.collection))
        this.#browser.putLocalStorageByKey(name, value);
      const userDto = CoinApiDTO.from(result).to().user;
      this.#repo.putUserDataInMemberCard({ key: projectKey, ...userDto });
    } else return response;
  }

  async postUserSessionLogout(projectKey, method, endpoint) {
    const result = await this.#repo.postUserSessionLogout(method, endpoint);
    const response = super.handleTerminal(projectKey, result);
    if (response.success) {
      const { card } = CoinApiView.from({ authenticated: false });
      const node = super.getProjectPartsWithHtml(card);
      const project = super.getProjectFromEntity(projectKey);
      const dashboard = project.dashboard;
      const collections = this.#repo.putCardInDashboard({
        dashboard,
        card: node.card,
      });
      [...collections].forEach((s) =>
        this.#browser.putLocalStorageByKey(s.name, []),
      );
    } else return response;
  }
  async postAllStateQuarters(projectKey, method, endpoint) {
    const result = await this.#repo.postAllStateQuarters(method, endpoint);
    return super.handleTerminal(projectKey, result); //Intentionally not wired
  }

  async putUserCollection(projectKey, method, endpoint, payload) {
    Object.entries(payload.collection).map(
      ([key, val]) =>
        (payload.collection[key] = [
          ...new Set([...this.#browser.getLocalStorageByKey(key), ...val]),
        ]),
    );
    const result = await this.#repo.putUserCollection(
      method,
      endpoint,
      payload,
    );
    const response = super.handleTerminal(projectKey, result);
    if (response.success) {
      const project = super.getProjectFromEntity(projectKey);
      const dashboard = project.dashboard;
      const collections = this.#repo.putCardInDashboard({
        dashboard,
        card: dashboard.firstChild,
      });
      [...collections].forEach((s) =>
        this.#browser.putLocalStorageByKey(s.name, [
          ...result.collection[s.name],
        ]),
      );
      this.#repo.putCollectionsInMemberCard({
        collections,
        ...result.collection,
      });
    } else return response;
  }

  async putUserPassword(projectKey, method, endpoint, payload) {
    const result = await this.#repo.putUserPassword(method, endpoint, payload);
    const response = super.handleTerminal(projectKey, result);
    if (!response.success) return response;
  }

  async putCoinApiProjectInSlide(button, slides) {
    const key = button.name;
    const slide = slides[button.dataset.pos];
    const projectCache = this.#repo.entity?.[key];
    if (projectCache)
      return super.putSelectedProjectInSlide(slide, projectCache);
    const result = await this.#repo.getAuthenticatedUser(undefined, "/api/me");
    const userDto = CoinApiDTO.from(result).to().user;
    const { dashboard } = ProjectView.from({});
    const { card } = CoinApiView.from(userDto);
    const nodes = super.getProjectPartsWithHtml(dashboard + card);
    const collections = this.#repo.putCardInDashboard(nodes);
    const rest = Object.keys(CoinApiRoutes);
    super.putProjectInSlide(key, slide, rest, nodes.dashboard);
    const response = super.handleTerminal(key, result);
    if (response.success) {
      this.#repo.putCollectionsInMemberCard({
        collections,
        archive: userDto.archive,
        favorites: userDto.favorites,
      });
      for (const [name, value] of Object.entries(result.collection))
        this.#browser.putLocalStorageByKey(name, value);
    } else return response;
  }
}
