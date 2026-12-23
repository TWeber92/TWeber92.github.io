export class AboutView {
  #main;
  constructor(data) {
    this.#html = data;
  }

  set #html(data) {
    this.#main = `
              <main id="${data.pageKey}" class="about-page">
                <section class="about-intro" aria-labelledby="about-heading">
                  <header>
                    <p class="eyebrow">Engineering Philosophy</p>
                    <h2 id="about-heading">How I Approach Software Engineering</h2>
                  </header>
                  <p class="intro-statement">
                    Every system boundary needs a translator. I focus on turning ambiguous
                    payloads into predictable contracts, allowing individual components
                    and services to operate within clearly defined responsibilities.
                  </p>
                  <p>
                    I approach software development by first understanding the problems
                    I'm trying to solve and the responsibilities involved. Tools and
                    frameworks provide valuable abstractions, but understanding why
                    those abstractions exist leads to better decisions about when and
                    how to use them. That understanding informs the architecture,
                    rather than allowing the tools to dictate it.
                  </p>
                </section>
                <section class="about-principles" aria-labelledby="principles-heading">
                  <header class="section-heading">
                    <p class="eyebrow">The Approach</p>
                    <h2 id="principles-heading">Principles Before Implementation</h2>
                  </header>
                  <article>
                    <h3>Understanding the Abstractions</h3>
                    <p>
                      I'm interested in the principles behind maintainable software:
                      separation of concerns, clear contracts, and well-defined
                      responsibilities. I don't assume every application needs the
                      same patterns or layers. I want to understand what purpose an
                      abstraction serves and what it makes easier to change,
                      maintain, or extend.
                    </p>
                  </article>
                  <article>
                    <h3>Applying Principles Across the Stack</h3>
                    <p>
                      I enjoy working across the boundaries between client applications,
                      backend services, and persistence. My projects explore how
                      responsibilities can remain distinct while still forming a
                      cohesive system. My
                      <a href="https://github.com/TWeber92/TWeber92.github.io" 
                        target="_blank" 
                        rel="noopener noreferrer">portfolio</a>
                      brings these pieces together through an interactive client
                      communicating with independently deployed services, allowing
                      visitors to exercise real API behavior.
                    </p>
                  </article>
                </section>
                <section class="about-integration" aria-labelledby="integration-heading">
                  <header class="section-heading">
                    <p class="eyebrow">Applied Engineering</p>
                    <h2 id="integration-heading">Integrating Systems</h2>
                  </header>
                  <p class="section-lead">
                    Integration is where architectural decisions become tangible.
                    These projects explore different aspects of connecting services,
                    coordinating responsibilities, and managing operational lifecycles.
                  </p>
                  <div class="project-disclosures">
                    <article class="project-disclosure">
                      <header>
                        <h3>IoT SiteWise Gateway</h3>
                        <p class="project-meta">
                          <span>Python / Flask</span>
                          <span>S3-Compatible Storage</span>
                        </p>
                      </header>
                      <p>
                        A simulated service client lets the gateway exercise
                        application logic against AWS IoT SiteWise-style responses,
                        backed by seeded asset data.
                      </p>
                      <details>
                        <summary>Explore implementation</summary>
                        <div class="disclosure-content">
                          <p>
                            I built a simulated AWS IoT SiteWise client that reproduces
                            the service's response structures using asset data seeded
                            into OORT's S3-compatible storage. This allows the gateway
                            to work against a familiar service contract without
                            depending on a live AWS environment.
                          </p>
                          <a href="#/project/iot-sitewise/active">
                            View Slide
                          </a>
                          <span aria-hidden="true"> · </span>
                          <a href="https://github.com/TWeber92/iot-sitewise-gateway" 
                            target="_blank" 
                            rel="noopener noreferrer">
                            View repository
                          </a>
                          <span aria-hidden="true"> · </span>
                          <a href="https://github.com/TWeber92/iot-sitewise-gateway/blob/main/src/common/mock_sitewise_client.py 
                            target="_blank" 
                            rel="noopener noreferrer"">
                            Inspect mock client
                          </a>
                        </div>
                      </details>
                    </article>
                    <article class="project-disclosure">
                      <header>
                        <h3>Coin Collection API</h3>
                        <p class="project-meta">
                          <span>Session Security</span>
                          <span>Client / Server</span>
                        </p>
                      </header>
                      <p>
                        Session-based security demonstrates how authentication
                        responsibilities are coordinated across the client/server boundary.
                      </p>
                      <details>
                        <summary>Explore implementation</summary>
                        <div class="disclosure-content">
                          <p>
                            The server validates the session, while the client responds
                            to the authentication outcome without needing direct access
                            to the HttpOnly cookie. A complementary client demonstrates
                            the interaction as part of the integrated portfolio experience.
                          </p>
                          <a href="#/project/coin-api/active">
                            View Slide
                          </a>
                          <span aria-hidden="true"> · </span>
                          <a href="https://github.com/TWeber92/coin-collection-backend" target="_blank" rel="noopener noreferrer">
                            View Repository
                          </a>
                          <span aria-hidden="true"> · </span>
                          <a href="/coin-collection-frontend/" target="_blank" rel="noopener noreferrer">
                            State Quarter Collection Demo
                          </a>
                        </div>
                      </details>
                    </article>
                    <article class="project-disclosure">
                      <header>
                        <h3>Portfolio Backend Infrastructure</h3>
                        <p class="project-meta">
                          <span>Cloudflare Workers</span>
                          <span>PostgreSQL / Hyperdrive</span>
                        </p>
                      </header>
                      <p>
                        Automated database lifecycle management connects independently
                        hosted infrastructure through scheduled execution.
                      </p>
                      <details>
                        <summary>Explore implementation</summary>
                        <div class="disclosure-content">
                          <p>
                            A Cloudflare Worker connects to Render-hosted PostgreSQL
                            through Hyperdrive, manages project database resets and
                            seeding, and synchronizes the resulting data to OORT storage.
                            A scheduled execution automates this lifecycle daily,
                            keeping the interactive portfolio projects supplied
                            with consistent data.
                          </p>
                          <a href="https://github.com/TWeber92/weber-profile-backend" target="_blank" rel="noopener noreferrer">
                            View repository
                          </a>
                        </div>
                      </details>
                    </article>
                  </div>
                </section>
                <section class="about-evolution" aria-labelledby="evolution-heading">
                  <header class="section-heading">
                    <p class="eyebrow">Continuous Improvement</p>
                    <h2 id="evolution-heading">Evolving Architecture</h2>
                  </header>
                  <p>
                    I don't consider architectural decisions permanent simply because
                    they made sense at the time. As my understanding develops, I revisit
                    responsibilities, question existing abstractions, and refine the
                    design. I value scalability, availability, security, and
                    maintainability, while recognizing that achieving them requires
                    context, trade-offs, and continual evaluation.
                  </p>
                </section>
                <aside id="pages" class="about-navigation">
                  <nav aria-label="About page navigation">
                    <ul>
                     <li id="contact" class="nav-entry">
                       <a href="#/page/contact" data-nav-item class="nav-item">
                         <span aria-hidden="true">📧</span>
                         <span>Contact</span>
                       </a>
                     </li>
                     <li id="projects" class="nav-entry">
                       <a href="#/page/projects" data-nav-item class="nav-item">
                         <span aria-hidden="true">🈸</span>
                         <span>Projects</span>
                       </a>
                     </li>
                    </ul>
                  </nav>
                </aside>
              </main>`;
  }

  #to() {
    return {
      main: this.#main,
    };
  }

  static from(data) {
    return new AboutView(data).#to();
  }
}
