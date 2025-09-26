"""
Flight Delay API Server

This server provides two main endpoints:
1. /api/airports - Returns a list of airports and their IDs sorted alphabetically
2. /api/delay-prediction - Returns prediction of flight delay probability for a given day of week and airport
"""

from flask import Flask, request, jsonify
import pickle
import pandas as pd
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS to allow frontend to call the API

# Path to model and airports data
MODEL_PATH = './model/flight_delay_model.pkl'
AIRPORTS_PATH = './data/airports.csv'

# Check if model and airports data exist
# In Flask 2.3.0 and later, before_first_request is removed
# We'll check these files when the server starts and on the first request
def check_files():
    # Check if model exists
    if not os.path.exists(MODEL_PATH):
        print(f"Warning: Model file not found at {MODEL_PATH}")
        print("Please run the Jupyter notebook to generate the model first.")
    
    # Check if airports data exists
    if not os.path.exists(AIRPORTS_PATH):
        print(f"Warning: Airports data not found at {AIRPORTS_PATH}")
        print("Please run the Jupyter notebook to generate the airports list first.")

# Check files at startup
check_files()

@app.route('/api/airports', methods=['GET'])
def get_airports():
    """
    Returns a list of airports and their IDs sorted alphabetically
    """
    try:
        # Load airports data
        airports_df = pd.read_csv(AIRPORTS_PATH)
        # Convert to list of dictionaries for JSON response
        airports_list = airports_df.to_dict(orient='records')
        return jsonify(airports_list)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/delay-prediction', methods=['GET'])
def get_delay_prediction():
    """
    Returns prediction of flight delay probability for a given day of week and airport
    
    Query parameters:
    - day: Day of week (0-6, where 0 is Monday)
    - airport: Airport ID
    """
    try:
        # Get query parameters
        day = request.args.get('day', type=int)
        airport = request.args.get('airport', type=int)
        
        # Validate parameters
        if day is None or airport is None:
            return jsonify({"error": "Missing 'day' or 'airport' parameter"}), 400
        
        if day < 0 or day > 6:
            return jsonify({"error": "Day parameter must be between 0 and 6"}), 400
        
        # Load model
        with open(MODEL_PATH, 'rb') as f:
            model = pickle.load(f)
        
        # Make prediction
        prediction = model.predict_proba([[day, airport]])
        
        # Get delay probability (assuming class 1 is "delayed")
        delay_probability = prediction[0][1]
        
        # Get model confidence
        confidence = max(prediction[0])
        
        return jsonify({
            "delay_probability": float(delay_probability),
            "confidence": float(confidence)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)