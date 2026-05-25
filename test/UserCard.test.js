import { describe, it, expect, beforeEach } from "vitest";
import "../components/UserCard.js";

describe("UserCard Component", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("debe renderizar el nombre del usuario", () => {
    document.body.innerHTML = `
      <user-card
        name="Alonso"
        role="Profesor"
        avatar="👨‍🏫">
      </user-card>
    `;

    const card = document.querySelector("user-card");

    expect(card.shadowRoot.textContent).toContain("Alonso");
  });

  it("debe renderizar el rol del usuario", () => {
    document.body.innerHTML = `
      <user-card
        name="Alonso"
        role="Profesor"
        avatar="👨‍🏫">
      </user-card>
    `;

    const card = document.querySelector("user-card");

    expect(card.shadowRoot.textContent).toContain("Profesor");
  });

  it("debe renderizar el avatar del usuario", () => {
    document.body.innerHTML = `
    <user-card
      name="Alonso"
      role="Profesor"
      avatar="👨‍🏫">
    </user-card>
  `;

    const card = document.querySelector("user-card");

    expect(card.shadowRoot.textContent).toContain("👨‍🏫");
  });

  it("debe disparar el evento saludar al hacer click", () => {
    document.body.innerHTML = `
    <user-card
      name="Alonso"
      role="Profesor"
      avatar="👨‍🏫">
    </user-card>
  `;

    const card = document.querySelector("user-card");

    let eventoDisparado = false;

    card.addEventListener("saludar", () => {
      eventoDisparado = true;
    });

    const boton = card.shadowRoot.querySelector("#saludar");

    boton.click();

    expect(eventoDisparado).toBe(true);
  });
});
