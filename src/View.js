import { WeberProfileError } from "./weber-profile-exception/WeberProfileError.js";
import { CarouselView } from "./weber-profile-view/CarouselView.js";
import { CoinApiView } from "./weber-profile-view/CoinApiView.js";
import { HeaderView } from "./weber-profile-view/HeaderView.js";
import { IoTSiteWiseView } from "./weber-profile-view/IoTSiteWiseView.js";
import { PageView } from "./weber-profile-view/PageView.js";
import { ProjectView } from "./weber-profile-view/ProjectView.js";

export class View {
  #views = {};

  constructor() {
    WeberProfileError.postErrorNode()
    this.#views.headerView = new HeaderView({})
    this.#views.carouselView = new CarouselView({})
    this.#views.projectView = new ProjectView({})
    this.#views.siteWiseView = new IoTSiteWiseView({})
    this.#views.coinApi = new CoinApiView({})
    this.#views.page = new PageView({})
  }

  get views() {
    return this.#views;
  }
}