// ========================================================
// 🌟 LOGIC 1: MOUSE HOVER SE DARK MODE (Screen Toggle)
// ========================================================
const wrapper = document.querySelector('.wrapper');
wrapper.addEventListener('mouseenter', function() { wrapper.classList.add('dark-mode'); });
wrapper.addEventListener('mouseleave', function() { wrapper.classList.remove('dark-mode'); });


// ========================================================
// 🌟 LOGIC 2: 4-ICON NAVIGATION CONTROL & HOVER VIDEOS
// ========================================================
const buttons = [
    document.getElementById("btnPage2"),
    document.getElementById("btnPage3"),
    document.getElementById("btnPage4"),
    document.getElementById("btnPage5")
];

const pages = [
    document.getElementById("taskPage"),
    document.getElementById("schedulePage"),
    document.getElementById("quotePage"),
    document.getElementById("timerPage")
];

const weatherPage = document.getElementById("weatherPage");

buttons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        weatherPage.classList.add("hide"); 
        pages.forEach(function(page) { page.classList.add("hide"); });
        buttons.forEach(function(btn) { btn.classList.remove("active-icon"); });

        pages[index].classList.remove("hide");
        button.classList.add("active-icon");

        if (index === 2) getLiveQuote(); 
    });

    button.addEventListener("mouseenter", function() {
        let video = button.querySelector("video");
        if (video) video.play();
    });

    button.addEventListener("mouseleave", function() {
        let video = button.querySelector("video");
        if (video) {
            video.pause();
            video.currentTime = 0; 
        }
    });
});

// Top left "Home" text par click hone se wapas Weather page aayega
document.querySelector(".home h1").addEventListener("click", function() {
    pages.forEach(function(page) { page.classList.add("hide"); });
    buttons.forEach(function(btn) { btn.classList.remove("active-icon"); });
    weatherPage.classList.remove("hide");
});


// ========================================================
// 🌟 LOGIC 3: LIVE SYSTEM CLOCK & DATE
// ========================================================
setInterval(updateClock, 1000);
function updateClock() {
    let currentData = new Date();
    document.getElementById("live-time").textContent = currentData.toLocaleTimeString();
    let options = { day: 'numeric', month: 'long', year: 'numeric' };
    document.getElementById("live-date").textContent = currentData.toLocaleDateString('en-GB', options);
}
updateClock();


// ========================================================
// 🌟 LOGIC 4: DYNAMIC CITY WEATHER SEARCH (100% FIXED)
// ========================================================
async function searchCityWeather() {
    let cityName = document.getElementById("cityInput").value;
    if (cityName.trim() === "") { alert("Pehle shaher ka naam likho!"); return; }

    try {
        // String Concat ka bilkul safe aur sahi server URL format
        let geoUrl = "https://open-meteo.com" + cityName + "&count=1&language=en&format=json";
        let geoResponse = await fetch(geoUrl);
        let geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("Shaher ka naam galat hai ya nahi mila!");
            return;
        }

        // List ka sabse pehla object extract kiya layer safe tarike se
        let firstResult = geoData.results.shift();
        let lat = firstResult.latitude;
        let lon = firstResult.longitude;

        // Asli weather fetching layer URL building string rules se
        let weatherUrl = "https://open-meteo.com" + lat + "&longitude=" + lon + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto";
        let weatherResponse = await fetch(weatherUrl);
        let weatherData = await weatherResponse.json();

        let currentLayer = weatherData.current;
        let liveTemp = currentLayer.temperature_2m;
        let liveHumidity = currentLayer.relative_humidity_2m;
        let liveWind = currentLayer.wind_speed_10m;
        let code = currentLayer.weather_code;

        let liveDesc = "Clear Sky";
        if (code > 0 && code <= 3) liveDesc = "Partly Cloudy";
        if (code >= 45 && code <= 48) liveDesc = "Foggy";
        if (code >= 51 && code <= 67) liveDesc = "Drizzling/Rainy";
        if (code >= 71 && code <= 86) liveDesc = "Snowy";
        if (code >= 95) liveDesc = "Thunderstorm";

        // HTML element targets mapping
        document.getElementById("location-text").textContent = firstResult.name + " (" + firstResult.country_code.toUpperCase() + ")";
        document.getElementById("temp-text").textContent = liveTemp + "°C";
        document.getElementById("weather-desc").textContent = liveDesc;
        document.querySelector(".weather-details").innerHTML = "<p>Humidity: " + liveHumidity + "%</p><p>Wind: " + liveWind + " km/h</p>";
        
        document.getElementById("cityInput").value = "";

        // Reset to main display parda
        pages.forEach(function(p) { p.classList.add("hide"); });
        buttons.forEach(function(b) { b.classList.remove("active-icon"); });
        weatherPage.classList.remove("hide");

    } catch (error) { 
        console.log("Weather fetch crashed:", error); 
    }
}


// ========================================================
// 🌟 LOGIC 5: TASK MANAGER SYSTEM
// ========================================================
const addTaskBtn = document.getElementById("addTaskBtn");
const taskListContainer = document.getElementById("taskListContainer");

addTaskBtn.addEventListener("click", function() {
    let title = document.getElementById("taskTitleInput").value;
    let details = document.getElementById("taskDetailsInput").value;
    let isImportant = document.getElementById("importantCheck").checked;

    if (title.trim() === "") { alert("Task ka title likhna zaroori hai!"); return; }

    let borderLeft = isImportant ? "border-left: 5px solid red;" : "";
    let template = "<div class='task-card' style='" + borderLeft + "'><div class='task-header'><h3>" + title + "</h3><button class='delete-btn'>×</button></div><p>" + details + "</p><button class='complete-btn'>Mark as Completed</button></div>";
    
    taskListContainer.innerHTML += template;
    document.getElementById("taskTitleInput").value = "";
    document.getElementById("taskDetailsInput").value = "";
    document.getElementById("importantCheck").checked = false;
});

taskListContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("complete-btn")) {
        let card = event.target.closest(".task-card");
        card.classList.toggle("task-done");
        event.target.textContent = card.classList.contains("task-done") ? "Completed ✓" : "Mark as Completed";
    }
    if (event.target.classList.contains("delete-btn")) {
        event.target.closest(".task-card").remove();
    }
});


// ========================================================
// 🌟 LOGIC 6: DAILY SCHEDULE TRACKER GRID EDITING
// ========================================================
document.querySelectorAll(".editable-text").forEach(function(block) {
    block.addEventListener("click", function() {
        let inputVal = prompt("Is block me kya schedule rakhna hai?", block.textContent);
        if (inputVal !== null && inputVal.trim() !== "") {
            block.textContent = inputVal;
        }
    });
});


// ========================================================
// 🌟 LOGIC 7: LIVE RANDOM QUOTE API FETCH
// ========================================================
async function getLiveQuote() {
    try {
        let response = await fetch("https://allorigins.win" + encodeURIComponent("https://zenquotes.io"));
        let jsonBundle = await response.json();
        let contents = JSON.parse(jsonBundle.contents);
        let actualQuote = contents.shift();
        
        document.getElementById("quoteText").textContent = '"' + actualQuote.q + '"';
        document.getElementById("quoteAuthor").textContent = "— " + actualQuote.a;
    } catch (e) { console.log("Quote offline."); }
}


// ========================================================
// 🌟 LOGIC 8: POMODORO TIMER COUNTDOWN TIMER
// ========================================================
let timerLoopMachine;
let secondsLeft = 25 * 60;
let isRunning = false;
const timerDisplay = document.getElementById("timerDisplay");

document.getElementById("startBtn").addEventListener("click", function() {
    if (isRunning === true) return;
    isRunning = true;

    timerLoopMachine = setInterval(function() {
        secondsLeft = secondsLeft - 1;
        let minutePart = Math.floor(secondsLeft / 60);
        let secondPart = secondsLeft % 60;
        
        timerDisplay.textContent = (minutePart < 10 ? "0" + minutePart : minutePart) + ":" + (secondPart < 10 ? "0" + secondPart : secondPart);

        if (secondsLeft === 0) {
            clearInterval(timerLoopMachine);
            alert("Work finished! Time for a short break.");
            isRunning = false;
        }
    }, 1000);
});

document.getElementById("pauseBtn").addEventListener("click", function() {
    clearInterval(timerLoopMachine);
    isRunning = false;
});

document.getElementById("resetBtn").addEventListener("click", function() {
    clearInterval(timerLoopMachine);
    isRunning = false;
    secondsLeft = 25 * 60;
    timerDisplay.textContent = "25:00";
});

document.getElementById("cityInput").addEventListener("keypress", function(ev) {
    if (ev.key === "Enter") searchCityWeather();
});

// Initial loader default layout setup (Lucknow auto setup on first load)
