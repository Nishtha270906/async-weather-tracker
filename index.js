const API_KEY = '4993b38d5be1e91a668ae3e14b686bb2'; // Aapki active API key [cite: 15]

// 2. DOM Elements
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherDisplay = document.getElementById('weatherDisplay');
const eventLog = document.getElementById('eventLog');
const historyList = document.getElementById('historyList');

// 3. Helper function to show logs in the UI Console area [cite: 51]
function addToLog(message) {
    const div = document.createElement('div');
    div.textContent = `> ${message}`;
    eventLog.appendChild(div);
}

// 4. Main Weather Function (Async/Await) [cite: 35]
async function getWeatherData(city) {
    // Sabse pehle UI aur Console clear karein
    eventLog.innerHTML = "";
    weatherDisplay.innerHTML = "Fetching data...";

    addToLog("Sync Start"); // Execution Order Track [cite: 51, 63]
    addToLog("(ASYNC) START fetching..."); // Before fetch log [cite: 53, 64]

    try {
        // Fetch API call [cite: 35]
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);

        // Error Handling for invalid responses [cite: 39, 42]
        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        // 5. Demonstrate Promise states using .then() [cite: 16, 44]
        Promise.resolve().then(() => {
            addToLog("Promise .then (Microtask)"); // Microtask analysis [cite: 18, 64]
        });

        // UI Update with all required fields [cite: 33, 75, 79]
        weatherDisplay.innerHTML = `
            <div class="weather-result">
                <p><strong>City:</strong> ${data.name}, ${data.sys.country}</p>
                <p><strong>Temp:</strong> ${data.main.temp}°C</p>
                <p><strong>Weather:</strong> ${data.weather[0].main}</p>
                <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
                <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
            </div>
        `;

        addToLog("(ASYNC) Data received"); // Success log [cite: 74]
        saveToHistory(city); // Save to Local Storage 

    } catch (error) {
        // User-friendly error messages [cite: 40, 60]
        weatherDisplay.innerHTML = `<span style="color:red; font-weight:bold;">${error.message}</span>`;
        addToLog(`Error: ${error.message}`);
    }

    // 6. Demonstrate Event Loop (Macrotask) [cite: 18, 64]
    setTimeout(() => {
        addToLog("setTimeout (Macrotask)");
    }, 0);
}

// 7. Local Storage - Search History [cite: 46]
function saveToHistory(city) {
    let history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    if (!history.includes(city.toLowerCase())) {
        history.push(city.toLowerCase());
        localStorage.setItem('weatherHistory', JSON.stringify(history));
        displayHistory();
    }
}

function displayHistory() {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    // Display recent searches on page load/update [cite: 48]
    historyList.innerHTML = history.map(city =>
        `<div class="history-item" onclick="reFetch('${city}')">${city}</div>`
    ).join('');
}

// Re-fetch weather when history item is clicked [cite: 49]
function reFetch(city) {
    cityInput.value = city;
    getWeatherData(city);
}

// 8. Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
        addToLog("Sync End"); // After fetch log to show non-blocking behavior [cite: 53, 63]
    }
});

// Load history when page opens [cite: 48]
window.onload = displayHistory;