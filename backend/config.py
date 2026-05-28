from pymongo import MongoClient
from pymongo.server_api import ServerApi
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URI = "mongodb+srv://JagadishElumalai:bZVqtpejbvl8iAlC@groportal.mbnff5k.mongodb.net/"
DB_NAME = os.getenv("USER_TABLE")

client = MongoClient(MONGO_URI, server_api=ServerApi('1'))
db = client[DB_NAME]
