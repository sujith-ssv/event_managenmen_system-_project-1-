// js/add_events.js

// Prefill form when arriving from the Events page in "edit" mode
window.addEventListener('DOMContentLoaded', () => {
  const editIndexRaw = localStorage.getItem('editIndex');
  if (editIndexRaw !== null) {
    const editIndex = parseInt(editIndexRaw, 10);
    const events = JSON.parse(localStorage.getItem('events')) || [];
    const ev = events[editIndex];
    if (ev) {
      // fill the form
      document.getElementById('eventName').value = ev.name || '';
      document.getElementById('eventDate').value = ev.date || '';
      document.getElementById('eventTime').value = ev.time || '';
      // reminder input (datetime-local) — only set if field exists
      const remEl = document.getElementById('reminderDateTime');
      if (remEl) remEl.value = ev.reminder || '';
      document.getElementById('eventLocation').value = ev.location || '';
      document.getElementById('eventDescription').value = ev.description || '';

      // optional: update heading/button text so user knows it's edit mode
      const h2 = document.querySelector('.event-container h2');
      if (h2) h2.textContent = 'Edit Event';
      const saveBtn = Array.from(document.querySelectorAll('.event-container button')).find(b => b.onclick && b.onclick.toString().includes('addEvents'));
      if (saveBtn) saveBtn.textContent = 'Update Event';
    }
  }
});

function addEvents() {
  const name = document.getElementById("eventName").value.trim();
  const date = document.getElementById("eventDate").value;
  const time = document.getElementById("eventTime").value;
  const reminderEl = document.getElementById("reminderDateTime");
  const reminder = reminderEl ? reminderEl.value : '';
  const location = document.getElementById("eventLocation").value.trim();
  const description = document.getElementById("eventDescription").value.trim();

  if (!name || !date || !time) {
    alert("Please fill in Event Name, Date, and Time.");
    return;
  }

  let events = JSON.parse(localStorage.getItem("events")) || [];
  const editIndexRaw = localStorage.getItem("editIndex");

  const eventData = {
    name,
    date,
    time,
    reminder,       // ISO datetime string from datetime-local
    location,
    description
  };

  if (editIndexRaw !== null) {
    const editIndex = parseInt(editIndexRaw, 10);
    // guard: if editIndex invalid, fall back to push
    if (!Number.isNaN(editIndex) && editIndex >= 0 && editIndex < events.length) {
      events[editIndex] = eventData;
    } else {
      events.push(eventData);
    }
    localStorage.removeItem('editIndex');
  } else {
    events.push(eventData);
  }

  localStorage.setItem("events", JSON.stringify(events));
  alert("Event saved!");
  window.location.href = "events.html";
}

function goToEvents() {
  window.location.href = "events.html";
}
