import { HtmlStore } from "../HtmlStore.js";
import { DocumentClient } from "../weber-profile-client/DocumentClient.js";

export class PageRepository extends DocumentClient {
  constructor(view, assets) {
    super();
    this.#entity = view.entity;
    this.#iconAssets = assets;
  }

  #entity;
  #iconAssets;

  get entity() {
    return this.#entity;
  }

  getPagePartsWithHtml(text) {
    return super.GET(text, (html) => HtmlStore.from(html).nodes);
  }

  async getSvgIconsFromAssets(suffixes) {
    return await Promise.all(
      suffixes.map(async (name) => {
        const svgText = await this.#iconAssets.GET(`${name}.svg`);
        return svgText;
      }),
    );
  }

  postDialogPageAssembly(context) {
    super.POST(context, ({ article }) => {
      this.#entity.page.append(article);
      // this.#entity.page.showModal();
    });
  }
  putMainInsidePageDisplay(context) {
    super.PUT(context, ({ pk, main }) => {
      const page = this.#entity.page;
      const { article } = page.children;
      const { header, footer } = article.children;
      const [title] = header.firstChild.children;
      page.dataset.page = pk;
      title.textContent = pk;
      footer.before(main);
      page.showModal();
    });
  }
}
