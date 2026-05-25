import css from "../css/user-card.css?inline";

class UserCard extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <style>${css}</style>

      <div class="card" part="card">

          <div class="avatar" part="avatar">
              ${this.getAttribute("avatar")}
          </div>

          <h3 part="name">
              ${this.getAttribute("name")}
          </h3>

          <p class="role" part="role">
              ${this.getAttribute("role")}
          </p>

          <div class="extra-info">
              <p>Estado: Activo</p>
              <p>Departamento: Académico</p>
          </div>

          <button id="saludar" part="button">
              Saludar
          </button>

      </div>
    `;
  }

  connectedCallback() {
    this.shadowRoot.querySelector("#saludar").addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("saludar", {
          bubbles: true,
          composed: true,
          detail: {
            mensaje: "⚠️Sesión por expirar",
          },
        }),
      );
    });
  }
}

customElements.define("user-card", UserCard);
