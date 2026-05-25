import css from "../css/warning-badge.css?inline";

class WarningBadge extends HTMLElement {
  static get observedAttributes() {
    return ["pulsing"];
  }

  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <style>
        ${css}

        :host {
          width: 100%;
          display: block;
        }
      </style>

      <div class="warning" part="badge">
          <slot></slot>
      </div>
    `;
  }

  attributeChangedCallback(name) {
    const badge = this.shadowRoot.querySelector(".warning");

    if (!badge) return;

    if (name === "pulsing") {
      if (this.hasAttribute("pulsing")) {
        badge.classList.add("pulse");
      } else {
        badge.classList.remove("pulse");
      }
    }
  }

  setMessage(message) {
    this.innerHTML = message;
    this.setAttribute("pulsing", "");
  }
}

customElements.define("warning-badge", WarningBadge);
