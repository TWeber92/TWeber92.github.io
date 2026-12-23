# TWeber92 Portfolio

A vanilla JavaScript portfolio that presents live backend projects in a DOM-driven carousel.

**Live site:** [TWeber92.github.io](https://tweber92.github.io/)

There is no build system or frontend framework. The browser imports native ES modules, creates the interface from JavaScript, routes hash-based URLs, and connects directly to live APIs.

## Projects

The portfolio includes six interactive project integrations:

| Project | API provider | Purpose |
|---|---|---|
| Spring REST Security | Render | Customer CRUD operations |
| Authors & Novels | Render | Author and novel CRUD operations |
| Cab Booking | Render | Booking and availability operations |
| Maven Library | Render | Library members and books |
| AWS IoT SiteWise | Render | Asset hierarchy and SiteWise actions |
| Coin API | Cloudflare Workers | Cryptocurrency collection data |

The profile metadata and project state API are served by Cloudflare Workers. Static assets and the technology icons are hosted with the frontend.

## Architecture

The application follows a layered structure based on browser-side contracts:

```text
View
  -> Controller
  -> Service
  -> Repository
  -> APIClient or DocumentClient
```

| Layer | Responsibility |
|---|---|
| `Application` | Instantiates clients, repositories, services, controllers, and project integrations |
| `View` | Creates view models and visible DOM containers |
| `Controller` | Adapts requests into service operations |
| `Service` | Implements project behavior and shared project logic |
| `Repository` | Reads or mutates the DOM cache and calls backend APIs |
| `Client` | Sends HTTP requests or performs DOM operations |
| `DTO` | Maps backend responses into browser-facing shapes |
| `Entity` | Represents assembled project state |
| `Enum` | Stores routes, endpoint URLs, actions, assets, and text |
| `Validation` | Validates form payloads before submission |

### DOM state

The browser cache is stored in a JavaScript entity map. Repositories use `DocumentClient` operations to assemble and mutate project elements, tables, forms, and terminal output. Switching projects replaces the active slide instead of rebuilding the whole page.

### Hash routing

The application uses URL fragments for navigation:

- `#/slide` and `#/slide/prev` / `#/slide/next` navigate the carousel
- `#/project/<project>/<position>` load a project into a slide
- `#/page/about`, `#/page/contact`, and `#/page/projects` open page overlays

`EventRegister` listens for browser events and `weber-profile-functions/index.js` dispatches event and route handlers.

## HTTP behavior

`APIClient` uses the browser `fetch` API with JSON request and response handling. Requests include credentials and return normalized success, client-error, server-error, or network-error results.

API bases are declared in:

- `src/weber-profile-enum/RenderBaseUrls.js`
- `src/weber-profile-enum/CloudFlareBaseUrls.js`

Render-backed services may have cold starts. The portfolio exposes request status and response output in an on-page terminal.

## Run locally

The site can be served by any static HTTP server. A server is required because the browser loads JavaScript modules and root-relative assets.

Using Node.js's `npx serve`:

```bash
npx serve .
```

Using Python:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:3000` or `http://localhost:8000`.

## Repository layout

```text
TWeber92.github.io/
├── assets/
│   └── icons/              # Technology and provider SVGs
├── src/
│   ├── weber-profile-client/       # API, Browser, and Document clients
│   ├── weber-profile-controller/   # Orchestrates request/response
│   ├── weber-profile-dto/          # Response -> DOM Schema mappers
│   ├── weber-profile-entity/       # Project, Carousel, Header models
│   ├── weber-profile-enum/         # Routes, BaseUrls, Assets
│   ├── weber-profile-exception/    # Custom error handling
│   ├── weber-profile-repository/   # DOM cache and network routing
│   ├── weber-profile-service/      # Business logic (inherits ProjectService)
│   ├── weber-profile-utility/      # Logger
│   ├── weber-profile-validation/   # Form validators
│   ├── weber-profile-view/         # ProjectView, EventRegister, HtmlStore
│   ├── styles/                     # carousel.css, header.css, project.css, index.css
│   ├── weber-profile-functions/    # Global event handlers (post, update, etc.)
│   ├── Application.js
│   ├── DocumentStore.js
│   ├── EventRegister.js
│   ├── HtmlStore.js
│   └── View.js
├── styles/
├── weber-profile-functions/
├── .github/modernize/
├── index.html
└── README.md
```

## Development notes

- Development requires only a static file server and a modern browser.
- The project has no package manifest, bundler, transpiler, or build step.
- JavaScript uses ES modules and browser APIs such as `fetch`, `DOMParser`, dialogs, and hash navigation.
- Root-relative paths in `index.html` and JavaScript require hosting from the repository root.
