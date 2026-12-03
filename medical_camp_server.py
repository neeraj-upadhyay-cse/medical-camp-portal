
import os
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("medical-camp.html")


@app.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    if not data:
        return jsonify({
            "success": False,
            "message": "Invalid registration data"
        }), 400

    name = data.get("name")
    age = data.get("age")
    contact = data.get("contact")
    camp = data.get("camp")

    print("\n========== NEW CAMP REGISTRATION ==========")
    print("Name:", name)
    print("Age:", age)
    print("Contact Number:", contact)
    print("Selected Camp:", camp)
    print("===========================================\n")

    return jsonify({
        "success": True,
        "message": "Registration successful!"
    })


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
