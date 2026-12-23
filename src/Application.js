import { APIClient } from "./weber-profile-client/APIClient.js";
import { AuthorsNovelsController } from "./weber-profile-controller/AuthorsNovelsController.js";
import { CabBookingController } from "./weber-profile-controller/CabBookingController.js";
import { CarouselController } from "./weber-profile-controller/CarouselController.js";
import { CoinApiController } from "./weber-profile-controller/CoinApiController.js";
import { HeaderController } from "./weber-profile-controller/HeaderController.js";
import { IoTSiteWiseController } from "./weber-profile-controller/IoTSiteWiseController.js";
import { MavenLibraryController } from "./weber-profile-controller/MavenLibraryController.js";
import { PageController } from "./weber-profile-controller/PageController.js";
import { ProjectController } from "./weber-profile-controller/ProjectController.js";
import { SpringSecurityController } from "./weber-profile-controller/SpringSecurityController.js";
import { CloudFlareBaseUrls } from "./weber-profile-enum/CloudFlareBaseUrls.js";
import { RenderBaseUrls } from "./weber-profile-enum/RenderBaseUrls.js";
import { AuthorsNovelsRepository } from "./weber-profile-repository/AuthorsNovelsRepository.js";
import { BrowserRepository } from "./weber-profile-repository/BrowserRepository.js";
import { CabBookingRepository } from "./weber-profile-repository/CabBookingRepository.js";
import { CarouselRepository } from "./weber-profile-repository/CarouselRepository.js";
import { CoinApiRepository } from "./weber-profile-repository/CoinApiRepository.js";
import { HeaderRepository } from "./weber-profile-repository/HeaderRepository.js";
import { IoTSiteWiseRepository } from "./weber-profile-repository/IoTSiteWiseRepository.js";
import { MavenLibraryRepository } from "./weber-profile-repository/MavenLibraryRepository.js";
import { PageRepository } from "./weber-profile-repository/PageRepository.js";
import { ProjectRepository } from "./weber-profile-repository/ProjectRepository.js";
import { SpringSecurityRepository } from "./weber-profile-repository/SpringSecurityRepository.js";
import { AuthorsNovelsService } from "./weber-profile-service/AuthorsNovelsService.js";
import { CabBookingService } from "./weber-profile-service/CabBookingService.js";
import { CarouselService } from "./weber-profile-service/CarouselService.js";
import { CoinApiService } from "./weber-profile-service/CoinApiService.js";
import { HeaderService } from "./weber-profile-service/HeaderService.js";
import { IoTSiteWiseService } from "./weber-profile-service/IoTSiteWiseService.js";
import { MavenLibraryService } from "./weber-profile-service/MavenLibraryService.js";
import { PageService } from "./weber-profile-service/PageService.js";
import { ProjectService } from "./weber-profile-service/ProjectService.js";
import { SpringSecurityService } from "./weber-profile-service/SpringSecurityService.js";
import { Logger } from "./weber-profile-utility/Logger.js";

export class Application {
  static #controllers = {};
  #clients = {};

  constructor() {
    Logger.setup(); // Turn on the console loggers
    const views = Application.viewInstance.views;
    const controllers = Application.#controllers;
    this.#buildClients();
    controllers.headerController = this.#buildHeader(views.headerView);
    controllers.pageController = this.#buildPage(views.page);
    controllers.carouselController = this.#buildCarousel(views.carouselView);
    controllers.projectController = this.#buildProject(
      views.projectView,
      (v, r) => {
        controllers.springSecurityController = this.#buildSpringSecurity(v, r);
        controllers.authorsNovelsController = this.#buildAuthorsNovels(v, r);
        controllers.cabBookingController = this.#buildCabBooking(v, r);
        controllers.mavenLibraryController = this.#buildMavenLibrary(v, r);
        controllers.iotSiteWiseController = this.#buildIoTSiteWise(v, r);
        controllers.coinApiController = this.#buildCoinApi(v, r);
      },
    );
  }

  static get controllers() {
    return Application.#controllers;
  }

  static viewInstance;

  #browser = new BrowserRepository();

  #buildClients() {
    const baseUrls = {
      springSecurity: RenderBaseUrls.SPRING_SECURITY,
      cabBooking: RenderBaseUrls.CAB_BOOKING,
      authorsNovels: RenderBaseUrls.AUTHORS_NOVELS,
      mavenLibrary: RenderBaseUrls.MAVEN_LIBRARY,
      iotSitewise: RenderBaseUrls.IOT_SITEWISE,
      coinApi: CloudFlareBaseUrls.COIN_API,
      profileApi: CloudFlareBaseUrls.PROFILE_API,
      localIcons: "../assets/icons/",
    };

    for (const [key, val] of Object.entries(baseUrls))
      this.#clients[key] = new APIClient(val);
  }

  #buildHeader(view) {
    const repo = new HeaderRepository(view);
    const service = new HeaderService(repo);
    return new HeaderController(service);
  }
  #buildPage(view) {
    const repo = new PageRepository(view, this.#clients.localIcons);
    const service = new PageService(repo);
    return new PageController(service);
  }
  #buildCarousel(view) {
    const repo = new CarouselRepository(view);
    const service = new CarouselService(repo);
    return new CarouselController(service);
  }
  #buildProject(view, children) {
    const repo = new ProjectRepository(view, this.#clients.profileApi);
    children(view, repo);
    const service = new ProjectService(repo);
    return new ProjectController(service);
  }

  #buildSpringSecurity(view, pRepo) {
    const repo = new SpringSecurityRepository(
      view,
      this.#clients.springSecurity,
      this.#clients.profileApi,
    );
    const service = new SpringSecurityService(repo, pRepo);
    return new SpringSecurityController(service);
  }

  #buildAuthorsNovels(view, pRepo) {
    const repo = new AuthorsNovelsRepository(
      view,
      this.#clients.authorsNovels,
      this.#clients.profileApi,
    );
    const service = new AuthorsNovelsService(repo, pRepo);
    return new AuthorsNovelsController(service);
  }

  #buildCabBooking(view, pRepo) {
    const repo = new CabBookingRepository(
      view,
      this.#clients.cabBooking,
      this.#clients.profileApi,
    );
    const service = new CabBookingService(repo, pRepo);
    return new CabBookingController(service);
  }

  #buildMavenLibrary(view, pRepo) {
    const repo = new MavenLibraryRepository(
      view,
      this.#clients.mavenLibrary,
      this.#clients.profileApi,
    );
    const service = new MavenLibraryService(repo, pRepo);
    return new MavenLibraryController(service);
  }
  #buildIoTSiteWise(view, pRepo) {
    const repo = new IoTSiteWiseRepository(view, this.#clients.iotSitewise);
    const service = new IoTSiteWiseService(repo, pRepo);
    return new IoTSiteWiseController(service);
  }
  #buildCoinApi(view, pRepo) {
    const repo = new CoinApiRepository(
      view,
      this.#clients.coinApi,
      this.#clients.profileApi,
    );
    const service = new CoinApiService(repo, pRepo, this.#browser);
    return new CoinApiController(service);
  }
}
