# Flight Delay Prediction Application

This project predicts the likelihood of flight delays based on the day of the week and arrival airport using machine learning. It consists of a data processing notebook, a Flask API server, and a web frontend.

## Project Structure

- `manage-flight-data.ipynb`: Jupyter notebook for data exploration, cleaning, and model building
- `data/flights.csv`: Original flight data from FAA (2013)
- `data/airports.csv`: Generated file with airport names and IDs (created by notebook)
- `model/flight_delay_model.pkl`: Trained machine learning model (created by notebook)
- `server/`: Flask API server
- `frontend/`: Web application for user interaction

## Setup and Running Instructions

### Step 1: Data Processing and Model Building

First, run the Jupyter notebook to process the data and build the prediction model:

```bash
jupyter notebook manage-flight-data.ipynb
```

Execute all cells in the notebook to:
1. Explore and clean the flight data
2. Build and save the prediction model
3. Generate the airports list

This will create two important files:
- `model/flight_delay_model.pkl`: The trained model
- `data/airports.csv`: List of airports and their IDs

### Step 2: Start the API Server

Install the required packages and start the server:

```bash
cd server
pip install -r requirements.txt
python app.py
```

The API server will start running on http://localhost:5000 with two endpoints:
- `GET /api/airports`: Returns a list of airports and their IDs
- `GET /api/delay-prediction?day=<day>&airport=<airport_id>`: Returns delay prediction

### Step 3: Launch the Frontend

Open `frontend/index.html` in your browser to use the application. You can do this by:

```bash
# For Windows
start frontend/index.html

# For macOS
open frontend/index.html

# For Linux
xdg-open frontend/index.html
```

## Using the Application

1. Select the day of the week from the dropdown menu
2. Select the arrival airport from the dropdown menu
3. Click "Predict Delay" to see the likelihood of a flight being delayed by more than 15 minutes

## Technologies Used

- **Data Processing**: Python, Pandas, Scikit-learn
- **Backend**: Flask, Flask-CORS
- **Frontend**: HTML, CSS, JavaScript (Vanilla)

## Notes

- The model is trained on 2013 FAA flight data
- A delay is defined as being more than 15 minutes late
- The prediction provides both a probability of delay and the model's confidence