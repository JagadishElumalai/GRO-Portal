from flask import Flask
from flask_cors import CORS
from routes.lead_routes import lead_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(lead_bp, url_prefix="/lead")

if __name__ == "__main__":
    app.run(debug=True, port=5000)
