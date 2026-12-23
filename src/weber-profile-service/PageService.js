import { Page } from "../weber-profile-entity/Page.js";
import { AboutView } from "../weber-profile-view/AboutView.js";
import { PageView } from "../weber-profile-view/PageView.js";

export class PageService {
  constructor(repo) {
    this.#repo = repo;
  }

  #repo;

  async postDialogPageAssembly() {
    const suffixes = [
      "fula-s3",
      "typescript",
      "css3",
      "html5",
      "javascript",
      "java",
      "maven",
      "spring",
      "docker",
      "flask",
      "python",
      "mysql",
      "postgresql",
      "cloudflare",
      "aws",
      "render",
    ];
    const iconText = await this.#repo.getSvgIconsFromAssets(suffixes);
    const { article } = PageView.from({ suffixes, svg: iconText });
    const nodes = this.#repo.getPagePartsWithHtml(article);
    console.log(nodes);

    const entity = Page.from(nodes);
    this.#repo.postDialogPageAssembly({ ...entity.to() });
  }

  putAboutPageOnDisplay(pageKey) {
    console.log("canary");
    const cached = this.#repo.entity[pageKey];
    console.log(cached);
    
    const main = cached ?? AboutView.from({ pageKey }).main;
    console.log(main);
    
    const body = cached ? main : this.#repo.getPagePartsWithHtml(main)[pageKey];
    console.log(body);
    this.#repo.putMainInsidePageDisplay({
      pk: pageKey,
      main: body,
    });
    console.log("canary");
    if (!cached) this.#repo.entity[pageKey] = body;
  }
}
