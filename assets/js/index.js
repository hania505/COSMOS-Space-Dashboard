const API_KEY = "fDzEmIhQHNFebzcm6WwcebOp6HMOUuZUCaC7Yptk";
const PLACEHOLDER_IMAGE_URL =
  "https://cosmos-space-dashboard-route.vercel.app/images/launch-placeholder.png";
let apodDate = document.getElementById("apod-date");
let apodImg = document.getElementById("apod-image");
let apodTitle = document.getElementById("apod-title");
let apodDateDetail = document.getElementById("apod-date-detail");
let apodCopyright = document.getElementById("apod-copyright");
let apodExplanation = document.getElementById("apod-explanation");
let apodMediaType = document.getElementById("apod-media-type");
let apodDateInfo = document.getElementById("apod-date-info");
let apodDateDisplay = document.getElementById("apod-date-display");
let apodVideo = document.getElementById("apod-video");

let todaySec = document.getElementById("today-in-space");
let launchesSec = document.getElementById("launches");
let planetsSec = document.getElementById("planets");

let launchStatus = document.getElementById("launch-status");
let launchName = document.getElementById("launch-name");
let launchCredit = document.getElementById("launch-credit");
let launchVehicle = document.getElementById("launch-vehicle");
let launchImage = document.getElementById("launch-image");
let launchDate = document.getElementById("launch-date");
let launchTime = document.getElementById("launch-time");
let launchDescription = document.getElementById("launch-description");
let launchLocation = document.getElementById("launch-location");
let launchCountry = document.getElementById("launch-country");
let daysRemaining = document.getElementById("days-remaining");

let launchesGrid = document.getElementById("launches-grid");

let planetsGrid = document.getElementById("planets-grid");
let planetDetailImage = document.getElementById("planet-detail-image");
let planetDetailName = document.getElementById("planet-detail-name");
let planetDetailDescription = document.getElementById(
  "planet-detail-description",
);
let planetDistance = document.getElementById("planet-distance");
let planetRadius = document.getElementById("planet-radius");
let planetMass = document.getElementById("planet-mass");
let planetDensity = document.getElementById("planet-density");
let planetOrbitalPeriod = document.getElementById("planet-orbital-period");
let planetRotation = document.getElementById("planet-rotation");
let planetMoons = document.getElementById("planet-moons");
let planetGravity = document.getElementById("planet-gravity");
let planetDiscoverer = document.getElementById("planet-discoverer");
let planetDiscoveryDate = document.getElementById("planet-discovery-date");
let planetBodyType = document.getElementById("planet-body-type");
let planetVolume = document.getElementById("planet-volume");
let planetFacts = document.getElementById("planet-facts");
let planetPerihelion = document.getElementById("planet-perihelion");
let planetAphelion = document.getElementById("planet-aphelion");
let planetEccentricity = document.getElementById("planet-eccentricity");
let planetInclination = document.getElementById("planet-inclination");
let planetAxialTilt = document.getElementById("planet-axial-tilt");
let planetTemp = document.getElementById("planet-temp");
let planetEscape = document.getElementById("planet-escape");
let planetsArray = [];

document
  .getElementById("today-apod-btn")
  .addEventListener("click", getTodaysAPOD);
document
  .getElementById("load-date-btn")
  .addEventListener("click", getAPODByDate);

document
  .getElementById("view-full-btn")
  .addEventListener("click", viewFullResolution);

const navLinks = document.querySelectorAll(".nav-link");

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function (e) {
    e.preventDefault();
    for (let j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.remove("bg-blue-500/10", "text-blue-400");
      navLinks[j].classList.add("text-slate-300", "hover:bg-slate-800");
    }
    this.classList.remove("text-slate-300", "hover:bg-slate-800");
    this.classList.add("bg-blue-500/10", "text-blue-400");
  });
}
async function getTodaysAPOD() {
  let response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`,
  );
  let data = await response.json();
  displayAPOD(data);
}

function formatDate(date) {
  let formattedDate = new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return formattedDate;
}

function displayAPOD(data) {
  launchesSec.classList.add("hidden");
  planetsSec.classList.add("hidden");
  todaySec.classList.remove("hidden");

  let date = formatDate(data.date);
  apodDate.innerHTML = `Astronomy Picture of the Day - ${date}`;
  apodTitle.innerHTML = data.title;
  apodDateDetail.innerHTML = date;
  apodExplanation.innerHTML = data.explanation;
  apodCopyright.innerHTML = data.copyright;
  apodMediaType.innerHTML = data.media_type;
  apodDateInfo.innerHTML = date;
  apodDateDisplay.textContent = date;
  if (data.media_type === "video") {
    apodImg.style.display = "none";
    apodVideo.style.display = "block";
    apodVideo.setAttribute("src", data.url);
  } else {
    apodImg.style.display = "block";
    apodImg.setAttribute("src", data.url);
    apodVideo.style.display = "none";
  }
}

async function getAPODByDate() {
  let dateInput = document.getElementById("apod-date-input").value;
  let response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${dateInput}`,
  );
  let data = await response.json();
  displayAPOD(data);
}

function viewFullResolution() {
  let a = document.createElement("a");
  a.setAttribute("href", apodImg.src);
  a.setAttribute("target", "_blank");
  a.click();
}

document
  .getElementById("today-in-space-link")
  .addEventListener("click", getTodaysAPOD);
document.getElementById("launches-link").addEventListener("click", getLaunches);
document.getElementById("planets-link").addEventListener("click", getPlanets);

const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");
let sidebarOpen = false;
if (window.innerWidth < 1024) {
  sidebar.style.transform = "translateX(-100%)";
}

sidebarToggle.addEventListener("click", function (e) {
  e.preventDefault();
  e.stopPropagation();

  if (sidebarOpen) {
    sidebar.style.transform = "translateX(-100%)";
  } else {
    sidebar.style.transform = "translateX(0)";
  }
  sidebarOpen = !sidebarOpen;
});
document.addEventListener("click", function (e) {
  if (
    sidebarOpen &&
    !sidebar.contains(e.target) &&
    !sidebarToggle.contains(e.target)
  ) {
    sidebar.style.transform = "translateX(-100%)";
    sidebarOpen = false;
  }
});
window.addEventListener("resize", function () {
  if (window.innerWidth >= 1024) {
    sidebar.style.transform = "translateX(0)";
    sidebarOpen = true;
  } else {
    sidebar.style.transform = "translateX(-100%)";
    sidebarOpen = false;
  }
});

async function getLaunches() {
  todaySec.classList.add("hidden");
  planetsSec.classList.add("hidden");
  launchesSec.classList.remove("hidden");

  let response = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
  );
  let data = await response.json();
  displayLaunches(data.results);
}

function formatLaunchDateTime(date) {
  let formattedDate = new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  let formattedTime = new Date(date).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });

  return [formattedDate, formattedTime];
}

function displayLaunches(launches) {
  featuredLaunch = launches[0];
  launchStatus.innerHTML = featuredLaunch.status.abbrev;
  launchName.innerHTML = featuredLaunch.name;
  launchCredit.innerHTML = featuredLaunch.mission.name;
  launchVehicle.innerHTML = featuredLaunch.rocket.configuration.name;
  launchImage.setAttribute("src", featuredLaunch.image.image_url);
  launchImage.onerror = function () {
    launchImage.setAttribute("src", PLACEHOLDER_IMAGE_URL);
  };
  let dateTime = formatLaunchDateTime(featuredLaunch.net);
  launchDate.innerHTML = dateTime[0];
  launchTime.innerHTML = dateTime[1] + " UTC";

  launchLocation.innerHTML = featuredLaunch.pad.location.name;
  launchCountry.innerHTML = featuredLaunch.pad.country.name;
  launchDescription.innerHTML = featuredLaunch.mission.description;
  let daysRemainingValue = Math.ceil(
    (new Date(featuredLaunch.net) - new Date()) / (1000 * 60 * 60 * 24),
  );
  if (daysRemainingValue > 0) {
    daysRemaining.innerHTML = daysRemainingValue;
  } else {
    document
      .getElementById("launch-countdown")
      .classList.replace("inline-flex", "hidden");
  }

  launchesGrid.innerHTML = "";
  for (let i = 1; i < 10; i++) {
    launchesGrid.innerHTML += `
                <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                <img src="${launches[i].image.image_url}" onerror="this.src='${PLACEHOLDER_IMAGE_URL}'" alt="${launches[i].name}"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform">
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                    ${launches[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    ${launches[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launches[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formatDate(launches[i].net)}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formatLaunchDateTime(launches[i].net)[1]} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launches[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launches[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700">
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
            `;
  }
}

async function getPlanets() {
  planetsSec.classList.remove("hidden");
  todaySec.classList.add("hidden");
  launchesSec.classList.add("hidden");
  let response = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets",
  );
  let data = await response.json();
  planetsArray = data.bodies;
  for (let i = 0; i < planetsArray.length; i++) {
    if (planetsArray[i].englishName === "Earth") {
      displayPlanet(planetsArray[i]);
      break;
    }
  }

  let planetCards = document.querySelectorAll(".planet-card");

  for (let i = 0; i < planetCards.length; i++) {
    planetCards[i].addEventListener("click", function () {
      let planetName = this.dataset.planetId;

      for (let j = 0; j < planetsArray.length; j++) {
        if (
          planetsArray[j].englishName.toLowerCase() === planetName.toLowerCase()
        ) {
          displayPlanet(planetsArray[j]);
          break;
        }
      }
    });
  }
}
function displayPlanet(planet) {
  planetDetailImage.src = planet.image;
  planetDetailName.textContent = planet.englishName;
  planetDetailDescription.textContent = planet.description;
  planetDistance.textContent = getPlanetDistance(planet.semimajorAxis);
  planetRadius.textContent = getPlanetRadius(planet.meanRadius);
  planetMass.textContent = getPlanetMass(planet.mass);
  planetDensity.textContent = getPlanetDensity(planet.density);
  planetOrbitalPeriod.textContent = getPlanetOrbitalPeriod(planet.sideralOrbit);
  planetRotation.textContent = getPlanetRotation(planet.sideralRotation);
  planetMoons.textContent = getPlanetMoons(planet.moons);
  planetGravity.textContent = getPlanetGravity(planet.gravity);
  planetDiscoverer.textContent = getPlanetDiscoverer(planet.discoveredBy);
  planetDiscoveryDate.textContent = getPlanetDiscoveryDate(
    planet.discoveryDate,
  );
  planetBodyType.textContent = getPlanetBodyType(planet.bodyType);
  planetVolume.textContent = getPlanetVolume(planet.vol);
  planetPerihelion.textContent = getPlanetPerihelion(planet.perihelion);
  planetAphelion.textContent = getPlanetAphelion(planet.aphelion);
  planetEccentricity.textContent = getPlanetEccentricity(planet.eccentricity);
  planetInclination.textContent = getPlanetInclination(planet.inclination);
  planetAxialTilt.textContent = getPlanetAxialTilt(planet.axialTilt);
  planetTemp.textContent = getPlanetTemp(planet.avgTemp);
  planetEscape.textContent = getPlanetEscape(planet.escape);

  planetFacts.innerHTML = `
    <li>Mass: ${getPlanetMass(planet.mass)}</li>
    <li>Surface gravity: ${getPlanetGravity(planet.gravity)}</li>
    <li>Density: ${getPlanetDensity(planet.density)}</li>
    <li>Axial tilt: ${getPlanetAxialTilt(planet.axialTilt)}</li>
  `;

  let planetComparisonTbody = document.getElementById(
    "planet-comparison-tbody",
  );
  planetComparisonTbody.innerHTML = "";

  const planetStyles = {
    Mercury: {
      color: "#9ca3af",
      badgeColor: "#ea580c",
      type: "Terrestrial",
    },
    Venus: {
      color: "#fb923c",
      badgeColor: "#ea580c",
      type: "Terrestrial",
    },
    Earth: {
      color: "#3b82f6",
      badgeColor: "#ea580c",
      type: "Terrestrial",
    },
    Mars: {
      color: "#ef4444",
      badgeColor: "#ea580c",
      type: "Terrestrial",
    },
    Jupiter: {
      color: "#fdba74",
      badgeColor: "#7c3aed",
      type: "Gas Giant",
    },
    Saturn: {
      color: "#fde047",
      badgeColor: "#7c3aed",
      type: "Gas Giant",
    },
    Uranus: {
      color: "#22d3ee",
      badgeColor: "#2563eb",
      type: "Ice Giant",
    },
    Neptune: {
      color: "#2563eb",
      badgeColor: "#2563eb",
      type: "Ice Giant",
    },
  };

  planetComparisonTbody.innerHTML = "";

  for (let i = 0; i < planetsArray.length; i++) {
    let planet = planetsArray[i];

    let style = planetStyles[planet.englishName] || {
      color: "#6b7280",
      badgeColor: "#6c757d",
      type: "Planet",
    };

    let distance = (planet.semimajorAxis / 149597870.7).toFixed(2);
    let diameter = Math.floor(planet.meanRadius * 2).toLocaleString();

    let mass = (
      (planet.mass.massValue * Math.pow(10, planet.mass.massExponent)) /
      5.97237e24
    ).toFixed(3);

    let orbitalPeriod =
      planet.sideralOrbit >= 365
        ? (planet.sideralOrbit / 365.25).toFixed(1) + " years"
        : Math.round(planet.sideralOrbit) + " days";

    let moons = planet.moons ? planet.moons.length : 0;

    planetComparisonTbody.innerHTML += `
    <tr ${
      planet.englishName === "Earth" ? 'style="background-color:#24324d;"' : ""
    }>
      <td class="px-4 py-3">
        <div class="flex items-center gap-2">
          <div
            style="
              width:20px;
              height:20px;
              border-radius:50%;
              background:${style.color};
            ">
          </div>
          <span>${planet.englishName}</span>
        </div>
      </td>

      <td class="px-4 py-3">${distance}</td>
      <td class="px-4 py-3">${diameter}</td>
      <td class="px-4 py-3">${mass}</td>
      <td class="px-4 py-3">${orbitalPeriod}</td>
      <td class="px-4 py-3">${moons}</td>

      <td class="px-4 py-3">
        <span
          style="
            background:${style.badgeColor};
            color:white;
            padding:4px 10px;
            border-radius:6px;
            font-size:12px;
            display:inline-block;
          ">
          ${style.type}
        </span>
      </td>
    </tr>
  `;
  }
}
function getPlanetDistance(value) {
  if (!value) return "N/A";
  let valueInMillionKm = value / 1000000;
  return `${valueInMillionKm.toFixed(1)} million km`;
}
function getPlanetRadius(value) {
  if (!value) return "N/A";
  return `${value.toFixed(0)} km`;
}
function getPlanetMass(mass) {
  if (!mass) return "N/A";
  return `${mass.massValue.toFixed(5)} × 10^${mass.massExponent} kg`;
}
function getPlanetDensity(value) {
  if (!value) return "N/A";
  return `${value.toFixed(2)} g/cm³`;
}
function getPlanetOrbitalPeriod(value) {
  if (!value) return "N/A";
  return `${value.toFixed(2)} days`;
}
function getPlanetRotation(value) {
  if (!value) return "N/A";
  return `${Math.abs(value).toFixed(2)} hours`;
}
function getPlanetMoons(value) {
  return value ? value.length : 0;
}
function getPlanetGravity(value) {
  if (!value) return "N/A";
  return `${value.toFixed(2)} m/s²`;
}
function getPlanetDiscoverer(value) {
  return value || "Known since antiquity";
}
function getPlanetDiscoveryDate(value) {
  return value || "Ancient times";
}
function getPlanetBodyType(value) {
  return value || "N/A";
}
function getPlanetVolume(vol) {
  if (!vol) return "N/A";
  return `${vol.volValue.toFixed(5)} × 10^${vol.volExponent} km³`;
}
function getPlanetPerihelion(value) {
  if (!value) return "N/A";
  return `${(value / 1_000_000).toFixed(1)}M km`;
}
function getPlanetAphelion(value) {
  if (!value) return "N/A";
  return `${(value / 1_000_000).toFixed(1)}M km`;
}
function getPlanetEccentricity(value) {
  if (!value) return "N/A";
  return value.toFixed(5);
}
function getPlanetInclination(value) {
  if (!value) return "N/A";
  return `${value.toFixed(2)}°`;
}
function getPlanetAxialTilt(value) {
  if (!value) return "N/A";
  return `${value.toFixed(2)}°`;
}
function getPlanetTemp(value) {
  if (!value) return "N/A";
  return `${(value - 273.15).toFixed(0)}°C`;
}
function getPlanetEscape(value) {
  if (!value) return "N/A";
  return `${(value / 1000).toFixed(2)} km/s`;
}
getTodaysAPOD();