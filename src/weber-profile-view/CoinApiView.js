import { handler as postForm } from "../../weber-profile-functions/postProjectForm.js";
import { handler as postProject} from "../../weber-profile-functions/postProjectView.js";

export class CoinApiView {
  #card;
  #coin;
  #details;

  constructor(data) {
    this.#html = data;
  }

  get routes() {
      const routes = new Map();
      const actions = [
        "coin-api/active",,
      ];
      for (const action of actions) {
        routes.set(`#/project/${action}`, [postProject, postForm]);
      }
      return routes;
    }

  set #html(data) {
    this.#card = `
            <div id="card">
              <section class="member-card" aria-label="Member Card">
                <header id="cardHead" class="card-header">
                  <div class="identity">
                    <h3 id="title" class="member-title">Quarter Collection Member</h3>
                    <p id="email" class="member-email">
                    ${data.authenticated ? data.email : "—"}</p>
                    <p id="userId" class="member-id">
                    ${data.authenticated ? data.id : "—"}</p>
                    <span id="authState" 
                          class="auth-state" 
                          data-auth-state="${data.authenticated ? "authenticated" : ""}">
                          ${data.authenticated ? "Authenticated" : "Unauthenticated"}
                    </span>
                  </div>
                  <time id="createdAt" class="created-at">
                  ${data.authenticated ? data.createdAt : "—"}</time>
                </header>
                <div id="session" class="member-session">
                  <p class="session-status">
                     ${
                       data.authenticated
                         ? `Welcome ${data.email?.split("@")[0]}`
                         : "No Current Session"
                     }.</p>
                </div>
                <form id="collections" class="user-collection" hidden>
                  <div class="collections-wrapper">
                    <div id="favorites" class="favorites-collection">
                      <label>
                        Favorites
                        <select name="favorites" data-collection="favorites">
                          <option selected disabled value="Favorites">Favorites</option>
                        </select>
                      </label>
                    </div>
                    <div id="archive" class="archive-collection">
                      <label>
                        Archive
                        <select name="archive" data-collection="archive">
                          <option selected disabled value="Archive">Archive</option>
                        </select>
                      </label>
                    </div>
                  </div>
                </form>
              </section>
            </div>`;
    this.#coin = `
          <div id="coin">
            <input type="checkbox" id="${data.stateName}" />
            <label for="${data.stateName}" 
                   aria-label="${data.stateName} State Quarter">
              <span>
                <span class="heads">
                  <img src="${data.obvThumb}" 
                  alt="${data.stateName} Quarter Heads"  />
                </span>
                <span class="tails">
                  <img src="${data.revThumb}" 
                  alt="${data.stateName} Quarter Tails"  />
                </span>
              </span>
            </label>
          </div>`;
    this.#details = `
          <aside id="details" 
                 class="coin-details" 
                 aria-label="${data.stateName} Quarter Details">
            <div class="detail-row" data-field="stateName">
              <span class="detail-label">State</span>
              <strong class="detail-value"> ${data.stateName}</strong>
            </div>
            <div class="detail-row" data-field="mintYear">
              <span class="detail-label">Mint Year</span>
              <time class="detail-value"> ${data.mintYear}</time>
            </div>
          </aside>`;
  }

  #to() {
    return {
      card: this.#card,
      coin: this.#coin,
      details: this.#details,
    };
  }

  static from(data) {
    return new CoinApiView(data).#to();
  }
}
