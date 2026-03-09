"""
AI Conversational Wealth Coach - Backend API
Flask server with onboarding, mentor chat, and investment calculator endpoints.
"""

import os
import json
from pathlib import Path
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from mentor_service import get_mentor_response
from finance_calculator import calculate_sip_future_value

load_dotenv()

app = Flask(__name__)
cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://localhost:5174,http://127.0.0.1:5173,http://127.0.0.1:5174").split(",")
CORS(app, origins=[o.strip() for o in cors_origins if o.strip()])

# JSON storage path for session data (MVP - no database)
DATA_DIR = Path(__file__).parent / "data"
DATA_FILE = DATA_DIR / "session_data.json"


def _ensure_data_dir():
    """Create data directory if it doesn't exist."""
    DATA_DIR.mkdir(exist_ok=True)


def _load_session(session_id: str) -> dict:
    """Load session data from JSON file."""
    _ensure_data_dir()
    if not DATA_FILE.exists():
        return {}
    
    try:
        with open(DATA_FILE, "r") as f:
            all_data = json.load(f)
            return all_data.get(session_id, {})
    except (json.JSONDecodeError, IOError):
        return {}


def _save_session(session_id: str, data: dict):
    """Save session data to JSON file."""
    _ensure_data_dir()
    all_data = {}
    if DATA_FILE.exists():
        try:
            with open(DATA_FILE, "r") as f:
                all_data = json.load(f)
        except (json.JSONDecodeError, IOError):
            pass
    
    all_data[session_id] = data
    with open(DATA_FILE, "w") as f:
        json.dump(all_data, f, indent=2)


# ============ ONBOARDING ============

@app.route("/api/onboarding", methods=["POST"])
def onboarding():
    """
    Receive onboarding data, calculate surplus, store in session.
    """
    data = request.get_json()
    session_id = request.headers.get("X-Session-ID", "default")
    
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    monthly_income = float(data.get("monthly_income", 0))
    monthly_expenses = float(data.get("monthly_expenses", 0))
    risk_tolerance = data.get("risk_tolerance", "Medium")
    investment_goal = data.get("investment_goal", "")
    
    surplus = monthly_income - monthly_expenses
    
    session_data = {
        "monthly_income": monthly_income,
        "monthly_expenses": monthly_expenses,
        "surplus": surplus,
        "risk_tolerance": risk_tolerance,
        "investment_goal": investment_goal,
    }
    
    _save_session(session_id, session_data)
    
    return jsonify({
        "success": True,
        "surplus": surplus,
        "message": "Onboarding complete"
    })


# ============ MENTOR CHAT ============

@app.route("/api/mentor/chat", methods=["POST"])
def mentor_chat():
    """
    Get AI mentor response for user's financial question.
    """
    data = request.get_json()
    session_id = request.headers.get("X-Session-ID", "default")
    
    if not data or "message" not in data:
        return jsonify({"error": "Message is required"}), 400
    
    user_question = data["message"]
    user_financial_data = _load_session(session_id)
    
    response = get_mentor_response(user_question, user_financial_data)
    
    return jsonify({
        "response": response,
        "success": True
    })


# ============ INVESTMENT CALCULATOR ============

@app.route("/api/calculator/sip", methods=["POST"])
def sip_calculator():
    """
    Calculate SIP future value and return yearly data for chart.
    """
    data = request.get_json()
    
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    monthly_investment = float(data.get("monthly_investment", 0))
    expected_return_rate = float(data.get("expected_return_rate", 12))
    investment_years = int(data.get("investment_years", 10))
    
    if monthly_investment <= 0 or investment_years <= 0:
        return jsonify({"error": "Invalid parameters"}), 400
    
    yearly_data = calculate_sip_future_value(
        monthly_investment,
        expected_return_rate,
        investment_years
    )
    
    return jsonify({
        "success": True,
        "yearly_data": yearly_data,
        "summary": {
            "final_value": yearly_data[-1]["future_value"] if yearly_data else 0,
            "total_invested": yearly_data[-1]["total_invested"] if yearly_data else 0,
            "total_returns": yearly_data[-1]["returns"] if yearly_data else 0,
        }
    })


# ============ SESSION ============

@app.route("/api/session", methods=["GET"])
def get_session():
    """Get current session data (for persistence across pages)."""
    session_id = request.headers.get("X-Session-ID", "default")
    data = _load_session(session_id)
    return jsonify({"data": data, "success": True})


@app.route("/api/health", methods=["GET"])
def health():
    """Health check endpoint for deployment."""
    return jsonify({"status": "ok", "service": "wealth-coach-api"})


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
