import css from "../css/weather-time.css?inline";

class WeatherTime extends HTMLElement {
  constructor() {
    super();

    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <style>${css}</style>

      <div class="weather" part="weather-box">

          <h2>${this.getAttribute("city")}</h2>

          <div class="temp">
              ${this.getAttribute("temperature")}
          </div>

          <div class="state">
              ${this.getAttribute("weather")}
          </div>

          <div class="extra-weather">
              <p>Humedad: 72%</p>
              <p>Viento: 12 km/h</p>
          </div>

      </div>
    `;
  }
}

customElements.define("weather-time", WeatherTime);
