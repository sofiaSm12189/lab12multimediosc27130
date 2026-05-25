import css from "../css/user-dashboard.css?inline";

class UserDashboard extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <style>${css}</style>

      <div class="dashboard" part="container">
          <slot></slot>
      </div>
    `;
  }

  connectedCallback() {
    this.addEventListener("saludar", (event) => {
      const warning = this.querySelector("warning-badge");

      if (warning) {
        warning.setMessage(event.detail.mensaje);
      }
    });
  }
}

customElements.define("user-dashboard", UserDashboard);
