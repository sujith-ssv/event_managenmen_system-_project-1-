let events = [];

// Add Event
function addEvent() {
    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const time = document.getElementById("eventTime").value;
    const location = document.getElementById("eventLocation").value.trim();
    const description = document.getElementById("eventDescription").value.trim();

    if (!name || !date || !time) {
        alert("Event name, date, and time are required");
        return;
    }

    const event = { id: Date.now(), name, date, time, location, description };
    events.push(event);
    renderEvents();
    clearForm();
}

// Render Events
function renderEvents() {
    const list = document.getElementById("eventsList");
    list.innerHTML = "";

    events.forEach(e => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${e.name}</strong> - ${e.date} ${e.time} <br>
            ${e.location ? e.location + " | " : ""}${e.description}
            <div class="event-actions">
                <button class="edit-btn" onclick="editEvent(${e.id})">Edit</button>
                <button class="delete-btn" onclick="deleteEvent(${e.id})">Delete</button>
            </div>
        `;
        list.appendChild(li);
    });
}

// Search Events
function searchEvents() {
    const search = document.getElementById("searchBar").value.toLowerCase();
    const filtered = events.filter(e =>
        e.name.toLowerCase().includes(search) ||
        e.description.toLowerCase().includes(search) ||
        e.location.toLowerCase().includes(search)
    );

    const list = document.getElementById("eventsList");
    list.innerHTML = "";
    filtered.forEach(e => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${e.name}</strong> - ${e.date} ${e.time} <br>
            ${e.location ? e.location + " | " : ""}${e.description}
            <div class="event-actions">
                <button class="edit-btn" onclick="editEvent(${e.id})">Edit</button>
                <button class="delete-btn" onclick="deleteEvent(${e.id})">Delete</button>
            </div>
        `;
        list.appendChild(li);
    });
}

// Edit Event
function editEvent(id) {
    const event = events.find(e => e.id === id);
    if (event) {
        document.getElementById("eventName").value = event.name;
        document.getElementById("eventDate").value = event.date;
        document.getElementById("eventTime").value = event.time;
        document.getElementById("eventLocation").value = event.location;
        document.getElementById("eventDescription").value = event.description;
        deleteEvent(id);
    }
}

// Delete Event
function deleteEvent(id) {
    events = events.filter(e => e.id !== id);
    renderEvents();
}

// Clear Form
function clearForm() {
    document.getElementById("eventName").value = "";
    document.getElementById("eventDate").value = "";
    document.getElementById("eventTime").value = "";
    document.getElementById("eventLocation").value = "";
    document.getElementById("eventDescription").value = "";
}
