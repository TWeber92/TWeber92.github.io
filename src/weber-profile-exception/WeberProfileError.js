// export class WeberProfileError extends Error {
//   static #node;
//   static #x;
//   #name;
//   #operation;
//   #status;
//   #timestamp;

//   constructor({ message, name, operation, status }) {
//     super(message);
//     this.#name = name;
//     this.#operation = operation;
//     this.#status = status;
//     this.#timestamp = new Date().toISOString();
//     this.node = WeberProfileError.#node;
//     this.x = WeberProfileError.#x;
//   }

//   toJSON() {
//     return {
//       message: this.message,
//       name: this.#name,
//       operation: this.#operation,
//       status: this.#status,
//       timestamp: this.#timestamp,
//     };
//   }
//   toToast() {
//     if (!this.node) return;

//     this.node.hidden = false;
//     setTimeout(() => (this.node.hidden = true), 8000);

//     const time = document.createElement("span");
//     time.textContent = new Date(this.toJSON().timestamp).toLocaleString(
//       "en-US",
//       {
//         month: "long",
//         day: "numeric",
//         hour: "numeric",
//         minute: "2-digit",
//       },
//     );
//     this.node.replaceChildren(this.message, time, this.x);
//   }

//   static postErrorNode() {
//     WeberProfileError.#node = Object.assign(document.createElement("div"), {
//       id: "overlay",
//       className: "error-banner",
//     });
//     WeberProfileError.#x = Object.assign(document.createElement("button"), {
//       id: "close",
//       innerHTML: "✕",
//     });
//     WeberProfileError.#x.hidden = false;
//     document.body.prepend(WeberProfileError.#node);
//     WeberProfileError.#node.appendChild(WeberProfileError.#x);
//     WeberProfileError.#node.hidden = true;
//   }

//   static get node() {
//     return WeberProfileError.#node;
//   }
//   static get x() {
//     return WeberProfileError.#x;
//   }
// }

import { DocumentStore } from "../DocumentStore.js";
import { HtmlStore } from "../HtmlStore.js";
export class WeberProfileError extends Error {
  static #node;
  static #x;
  static #countdownEl;
  static #intervalId = null;
  static #timeoutId = null;

  #name;
  #operation;
  #status;
  #timestamp;

  constructor({ message, name, operation, status } = {}) {
    super(message);
    this.#name = name;
    this.#operation = operation;
    this.#status = status;
    this.#timestamp = new Date().toISOString();
    this.node = WeberProfileError.#node;
    this.x = WeberProfileError.#x;
  }

  static #clearTimers() {
    if (WeberProfileError.#intervalId !== null) {
      clearInterval(WeberProfileError.#intervalId);
      WeberProfileError.#intervalId = null;
    }
    if (WeberProfileError.#timeoutId !== null) {
      clearTimeout(WeberProfileError.#timeoutId);
      WeberProfileError.#timeoutId = null;
    }
  }

  static hideNode() {
    WeberProfileError.#clearTimers();
    const node = WeberProfileError.#node;
    if (node?.isConnected && node.matches(":popover-open")) {
      node.hidePopover();
    }
    if (WeberProfileError.#countdownEl) {
      WeberProfileError.#countdownEl.textContent = "";
      WeberProfileError.#countdownEl.hidden = true;
    }
  }

  toJSON() {
    return {
      message: this.message,
      name: this.#name,
      operation: this.#operation,
      status: this.#status,
      timestamp: this.#timestamp,
    };
  }

  toToast({ seconds = 0, messages = {}, autoHideMs = 8000 } = {}) {
    const hasCustomMessages = Object.keys(messages).length > 0;
    if (!hasCustomMessages) {
      messages = {
        remain: (remaining) => `${remaining}s remaining`,
        extend: "",
      };
    }
    const formatCountdown = (remaining) =>
      remaining > 0 ? messages.remain(remaining) : messages.extend;

    WeberProfileError.#clearTimers();
    this.node.showPopover();
    const span = `<span id="time" 
                    class="toast-time">
                    ${new Date(this.#timestamp).toLocaleString("en-US", {
                      month: "long",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}</span>`;
    const { time } = HtmlStore.from(span).nodes;
    const countdownEl = WeberProfileError.#countdownEl;
    if (seconds > 0 && countdownEl) {
      const startedAt = Date.now();
      countdownEl.hidden = false;
      const tick = () => {
        const remaining = Math.max(
          0,
          seconds - Math.floor((Date.now() - startedAt) / 1000),
        );
        countdownEl.textContent = formatCountdown(remaining);
      };
      tick();
      WeberProfileError.#intervalId = setInterval(tick, 1000);
      this.node.replaceChildren(this.message, countdownEl, time, this.x);
    } else {
      if (countdownEl) {
        countdownEl.textContent = "";
        countdownEl.hidden = true;
      }
      this.node.replaceChildren(this.message, time, this.x);
      if (autoHideMs > 0) {
        WeberProfileError.#timeoutId = setTimeout(
          WeberProfileError.hideNode,
          autoHideMs,
        );
      }
    }
  }

  static postErrorNode() {
    const node = document.body.appendChild(
      DocumentStore.createDivElement({
        id: "exception",
        className: "error-banner",
      }).node,
    );
    node.popover = "manual";
    node.hidePopover();
    WeberProfileError.#node = node;
    const countdown = `<span id="count" 
                             class="toast-countdown"
                             hidden> 
                             </span>`;
    const closeBtn = `<button id="close" 
                              type="button" 
                              popovertarget="exception">✕</button>`;
    const { count, close } = HtmlStore.from(countdown + closeBtn).nodes;
    WeberProfileError.#countdownEl = count;
    WeberProfileError.#x = close;
    node.append(count, close);
  }

  static get node() {
    return WeberProfileError.#node;
  }
  static get x() {
    return WeberProfileError.#x;
  }
}
export class CloudFlareException extends WeberProfileError {
  #seconds;

  constructor({
    operation,
    seconds = 15,
    message = "CloudFlare to save the day...",
    name = "CloudFlareApi",
    status = "PENDING",
  } = {}) {
    super({ message, name, operation, status });
    this.#seconds = seconds;
  }

  to() {
    return {
      seconds: this.#seconds,
      messages: {
        remain: (remaining) => ` up to ${remaining}s remaining`,
        extend: "Still sifting clouds...",
      },
      node: this.node,
    };
  }
}

export class RenderAPIException extends WeberProfileError {
  #seconds;

  constructor({
    operation,
    seconds = 60,
    message = "Shh.. Waking sleeping Render web service,",
    name = "RenderColdStart",
    status = "PENDING",
  } = {}) {
    super({ message, name, operation, status });
    this.#seconds = seconds;
  }

  to() {
    return {
      seconds: this.#seconds,
      messages: {
        remain: (remaining) => ` up to ${remaining}s remaining`,
        extend: "Still spinning up Render service...",
      },
      node: this.node,
    };
  }
}
export class ValidationError extends WeberProfileError {
  #input;
  #span;
  constructor({ target, name, message, operation }) {
    super({ message: Object.values(message), name, operation, status: 400 }); // 👈 object
    this.#input = target;
    this.#span = target.nextSibling;
  }
  toSpan() {
    if (!this.#span) return;
    this.#input.setCustomValidity(this.message);
    this.#span.textContent = this.message;
    this.#span.hidden = false;
  }
}

export class APIError extends WeberProfileError {
  constructor(message, name, operation, status) {
    super({ message, name, operation, status });
  }
}
export class TerminalException extends Error {
  constructor(message, data = null, terminal, status = 500) {
    super(message);
    this.name = "TerminalException";
    this.data = data;
    this.terminal = terminal;
    this.status = status;
  }

  toTerminal() {
    if (!this.terminal) return;
    const output = this.terminal.children.output;
    output.dataset.status = this.status;
    const statusHeader = `[ HTTP ${this.status} ]`;
    const messageLine = this.message ? `${this.message}\n\n` : "";
    const dataLine = this.data ? JSON.stringify(this.data, null, 2) : "";
    output.firstChild.textContent = `${statusHeader}\n${messageLine}${dataLine}`;
    this.terminal.open = true;
  }
}
