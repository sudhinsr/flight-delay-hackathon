// Constants
const API_BASE_URL = 'http://localhost:5000/api';
const AIRPORTS_ENDPOINT = `${API_BASE_URL}/airports`;
const PREDICTION_ENDPOINT = `${API_BASE_URL}/delay-prediction`;

// DOM Elements
const daySelect = document.getElementById('day-select');
const airportSelect = document.getElementById('airport-select');
const predictBtn = document.getElementById('predict-btn');
const resultsContainer = document.getElementById('results-container');
const resultsContent = document.getElementById('results-content');

// Initialize the application
document.addEventListener('DOMContentLoaded', init);

function init() {
    // Load airports data
    loadAirports();
    
    // Add event listener for prediction button
    predictBtn.addEventListener('click', getPrediction);
}

// Load airports from API
async function loadAirports() {
    try {
        const response = await fetch(AIRPORTS_ENDPOINT);
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const airports = await response.json();
        
        // Clear loading option
        airportSelect.innerHTML = '';
        
        // Add airports to select element, sorted by name
        airports.forEach(airport => {
            const option = document.createElement('option');
            option.value = airport.airport_id;
            option.textContent = airport.airport_name;
            airportSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading airports:', error);
        airportSelect.innerHTML = '<option value="">Error loading airports</option>';
    }
}

// Get delay prediction from API
async function getPrediction() {
    const day = daySelect.value;
    const airport = airportSelect.value;
    
    // Validate inputs
    if (!airport) {
        showError('Please select an airport');
        return;
    }
    
    // Show loading state
    resultsContent.innerHTML = '<div class="loading">Loading prediction...</div>';
    
    try {
        const response = await fetch(`${PREDICTION_ENDPOINT}?day=${day}&airport=${airport}`);
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const prediction = await response.json();
        displayResults(prediction, day, airport);
    } catch (error) {
        console.error('Error getting prediction:', error);
        showError('Failed to get prediction. Is the server running?');
    }
}

// Display prediction results
function displayResults(prediction, day, airport) {
    const delayProbability = prediction.delay_probability * 100;
    const confidence = prediction.confidence * 100;
    const airportName = airportSelect.options[airportSelect.selectedIndex].text;
    const dayName = daySelect.options[daySelect.selectedIndex].text;
    
    // Create color based on probability (green to red)
    const colorValue = Math.min(255, Math.round((delayProbability / 50) * 255));
    const color = `rgb(${colorValue}, ${255 - colorValue}, 0)`;
    
    resultsContent.innerHTML = `
        <p><strong>Day of Week:</strong> ${dayName}</p>
        <p><strong>Airport:</strong> ${airportName}</p>
        <p><strong>Delay Probability:</strong> ${delayProbability.toFixed(1)}%</p>
        <p><strong>Model Confidence:</strong> ${confidence.toFixed(1)}%</p>
        
        <div class="probability-meter">
            <div class="probability-bar" style="width: ${delayProbability}%; background-color: ${color}"></div>
            <div class="probability-label">${delayProbability.toFixed(1)}% Chance of Delay</div>
        </div>
        
        <p><em>Based on FAA flight data from 2013</em></p>
    `;
}

// Display error message
function showError(message) {
    resultsContent.innerHTML = `<div class="error">${message}</div>`;
}