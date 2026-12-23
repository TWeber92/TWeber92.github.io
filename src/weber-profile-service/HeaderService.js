import { HeaderDTO } from "../weber-profile-dto/HeaderDTO.js";
import { Header } from "../weber-profile-entity/Header.js";
import { HeaderView } from "../weber-profile-view/HeaderView.js";

export class HeaderService {
  constructor(repo) {
    this.#repo = repo;
  }

  #repo;
  putContextInHeader() {
    const { headerContext, headerBtns } = HeaderView.from({});
    const context = this.#repo.getHeaderContextWithHtml(headerContext);
    const buttons = this.#repo.getHeaderContextWithHtml(headerBtns);
    const entity = Header.from({
      title: context.title,
      menu: context.menu,
      hamburger: context.hamburger,
      mobile: context.navMenu,
      buttons,
    });
    this.#repo.putHeaderAssemblyTogether(entity.to());
  }

  putMenuNavOnOffDisplay(menuBtn) {
    const buttons = this.#repo.getButtonsFromEntity();
    this.#repo.putMenuNavOnOffDisplay(buttons);
    this.putNewIconInHeader(menuBtn);
  }
  putNewIconInHeader(menuBtn) {
    this.#repo.putNewMenuButtonInHeader(menuBtn);
  }
}
