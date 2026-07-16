const API_KEY = "fDzEmIhQHNFebzcm6WwcebOp6HMOUuZUCaC7Yptk";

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

document
  .getElementById("today-apod-btn")
  .addEventListener("click", getTodaysAPOD);
document
  .getElementById("load-date-btn")
  .addEventListener("click", getAPODByDate);

document
  .getElementById("view-full-btn")
  .addEventListener("click", viewFullResolution);

async function getTodaysAPOD() {
  let response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`,
  );
  let data = await response.json();
  displayAPOD(data);
}

function displayAPOD(data) {
  apodDate.innerHTML = `Astronomy Picture of the Day - ${data.date}`;
  apodTitle.innerHTML = data.title;
  apodDateDetail.innerHTML = data.date;
  apodExplanation.innerHTML = data.explanation;
  apodCopyright.innerHTML = data.copyright;
  apodMediaType.innerHTML = data.media_type;
  apodDateInfo.innerHTML = data.date;
  apodDateDisplay.textContent = data.date;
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
  console.log(data);
}

document.getElementById("today-in-space-link").addEventListener("click", getTodaysAPOD);
document.getElementById("launches-link").addEventListener("click", getLaunches);
// document.getElementById("planets-link").addEventListener("click", getPlanets);

async function getLaunches(){
  let response = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
  let data = await response.json();
  console.log(data);
}

function viewFullResolution() {}

getTodaysAPOD();
