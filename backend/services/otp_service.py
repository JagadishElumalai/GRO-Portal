import random

otp_store = {}  # TEMP storage

def generate_otp(phone):
    otp = random.randint(100000, 999999)
    otp_store[phone] = otp
    print(f"OTP for {phone}: {otp}")  # For testing
    return otp

def verify_otp(phone, otp):
    return otp_store.get(phone) == otp