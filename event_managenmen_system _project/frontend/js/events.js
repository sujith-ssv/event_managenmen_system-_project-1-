let events = [];
let remindedEvents = {};
let currentReminderEvent = null;

function loadEvents() {
    events = JSON.parse(localStorage.getItem("events")) || [];
    displayEvents(events);
    checkReminders();
}

function displayEvents(eventsToDisplay) {
    const eventsList = document.getElementById("eventsList");

    if (eventsToDisplay.length === 0) {
        eventsList.innerHTML = "<p>No events found.</p>";
        return;
    }

    let html = "<ul>";
    eventsToDisplay.forEach((event, index) => {
        html += `
        <li>
            <strong>${event.name}</strong><br>
            Date: ${event.date} Time: ${event.time}<br>
            Reminder: ${event.reminder || "Not set"}<br>
            Location: ${event.location || "N/A"}<br>
            Description: ${event.description || "N/A"}<br>
            <button onclick="editEvent(${index})">Edit</button>
            <button onclick="deleteEvent(${index})">Delete</button>
        </li>`;
    });
    html += "</ul>";

    eventsList.innerHTML = html;
}

function deleteEvent(index) {
    if (confirm("Are you sure you want to delete this event?")) {
        events.splice(index, 1);
        localStorage.setItem("events", JSON.stringify(events));
        displayEvents(events);
    }
}

function editEvent(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "add_events.html";
}

// Show reminder popup
function showReminderPopup(event) {
    document.getElementById("reminderTitle").innerText = event.name;
    document.getElementById("reminderTime").innerText =
        `Starts at ${event.date} ${event.time}`;
    document.getElementById("reminderPopup").style.display = "block";
    currentReminderEvent = event;
}

// Snooze reminder for 5 min
function snoozeReminder() {
    if (currentReminderEvent) {
        let snoozeTime = new Date();
        snoozeTime.setMinutes(snoozeTime.getMinutes() + 5);
        currentReminderEvent.reminder = snoozeTime.toISOString();
        localStorage.setItem("events", JSON.stringify(events));
    }
    dismissReminder();
}

// Dismiss popup
function dismissReminder() {
    document.getElementById("reminderPopup").style.display = "none";
}

// Check reminders every 10 seconds
function checkReminders() {
    const now = new Date();

    events.forEach(event => {
        if (!event.reminder || remindedEvents[event.name]) return;

        const reminderTime = new Date(event.reminder);
        if (now >= reminderTime && now - reminderTime < 60000) {
            showReminderPopup(event);
            remindedEvents[event.name] = true;
        }
    });

    setTimeout(checkReminders, 10000);
}

window.onload = loadEvents;
