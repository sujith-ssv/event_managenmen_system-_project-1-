from flask import Blueprint, request, jsonify
from backend.database import get_db

event_bp = Blueprint("event_bp", __name__)

# Create event
@event_bp.route("/api/events", methods=["POST"])
def add_event():
    data = request.get_json()
    name = data.get("name")
    date = data.get("date")
    time = data.get("time")
    location = data.get("location")
    description = data.get("description")

    if not all([name, date, time, location, description]):
        return jsonify({"success": False, "message": "All fields are required"}), 400

    db = get_db()
    cursor = db.cursor()
    cursor.execute(
        "INSERT INTO events (name, date, time, location, description) VALUES (?, ?, ?, ?, ?)",
        (name, date, time, location, description)
    )
    db.commit()

    return jsonify({"success": True, "message": "Event added successfully"})

# Get all events
@event_bp.route("/api/events", methods=["GET"])
def get_events():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT id, name, date, time, location, description FROM events")
    events = [
        {
            "id": row[0],
            "name": row[1],
            "date": row[2],
            "time": row[3],
            "location": row[4],
            "description": row[5]
        }
        for row in cursor.fetchall()
    ]
    return jsonify(events)

# Delete event
@event_bp.route("/api/events/<int:event_id>", methods=["DELETE"])
def delete_event(event_id):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("DELETE FROM events WHERE id=?", (event_id,))
    db.commit()
    return jsonify({"success": True, "message": "Event deleted successfully"})
# Update event
@event_bp.route("/api/events/<int:event_id>", methods=["PUT"])
def update_event(event_id):
    data = request.get_json()
    name = data.get("name")
    date = data.get("date")
    time = data.get("time")
    location = data.get("location")
    description = data.get("description")

    if not all([name, date, time, location, description]):
        return jsonify({"success": False, "message": "All fields are required"}), 400

    db = get_db()
    cursor = db.cursor()
    cursor.execute("""
        UPDATE events
        SET name=?, date=?, time=?, location=?, description=?
        WHERE id=?
    """, (name, date, time, location, description, event_id))
    db.commit()

    return jsonify({"success": True, "message": "Event updated successfully"})
