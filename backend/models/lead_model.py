from config import db
from datetime import datetime

lead_collection = db.Personal_Details

def create_lead(data):
    data["otpVerified"] = False
    data["createdAt"] = datetime.utcnow()
    return lead_collection.insert_one(data)

def update_lead(phone, update_data):
    return lead_collection.update_one(
        {"phone": phone},
        {"$set": update_data}
    )

def get_lead(phone):
    return lead_collection.find_one({"phone": phone})