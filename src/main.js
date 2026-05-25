import "./components/UserCard.js";
import "./components/WeatherTime.js";
import "./components/WarningBadge.js";
import "./components/UserDashboard.js";

document.querySelector("#app").innerHTML = `
  <user-dashboard>

    <user-card
      name="Alonso"
      role="Profesor"
      avatar="👨‍🏫">
    </user-card>

    <weather-time
      city="Liberia"
      temperature="31°C"
      weather="Sunny">
    </weather-time>

    <warning-badge pulsing>
      Hola Alonso 👋
    </warning-badge>

  </user-dashboard>
`;
