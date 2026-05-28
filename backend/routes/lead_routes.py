from flask import Blueprint, request, jsonify
from models.lead_model import create_lead, update_lead, get_lead
from services.otp_service import generate_otp, verify_otp

lead_bp = Blueprint("lead", __name__)

@lead_bp.route("/create", methods=["POST"])
def create():
    data = request.json

    required_fields = ["name", "employmentType", "loanType", "phone"]
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"{field} required"}), 400

    create_lead(data)
    return jsonify({"message": "Lead created"}), 201

@lead_bp.route("/send-otp", methods=["POST"])
def send_otp():
    phone = request.json.get("phone")

    if not phone:
        return jsonify({"error": "Phone required"}), 400

    generate_otp(phone)
    return jsonify({"message": "OTP sent"}), 200

@lead_bp.route("/verify-otp", methods=["POST"])
def verify():
    phone = request.json.get("phone")
    otp = request.json.get("otp")

    if verify_otp(phone, int(otp)):
        update_lead(phone, {"otpVerified": True})
        return jsonify({"message": "OTP verified"}), 200

    return jsonify({"error": "Invalid OTP"}), 400

@lead_bp.route("/identity", methods=["POST"])
def identity():
    phone = request.json.get("phone")
    pan = request.json.get("pan")
    aadhaar = request.json.get("aadhaar")

    if not phone or not pan or not aadhaar:
        return jsonify({"error": "All fields required"}), 400

    update_lead(phone, {
        "pan": pan,
        "aadhaar": aadhaar
    })

    return jsonify({"message": "Identity saved"}), 200


