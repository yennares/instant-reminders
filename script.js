let reminders = [];

const alertModal = document.getElementById('reminderAlert');
const alertMessageElement = document.getElementById('alertMessage');
const statusMessage = document.getElementById('statusMessage');
const remindersListDiv = document.getElementById('remindersList');
const noRemindersMessage = document.getElementById('noRemindersMessage');

// Function to play beep sound using Web Audio API
function playBeepSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 1000; // Frequency in Hz
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 5.0);
    } catch (e) {
        console.warn("Could not play reminder sound:", e);
    }
}

const statusErrorColor = getComputedStyle(document.documentElement).getPropertyValue('--status-error');
const statusSuccessColor = getComputedStyle(document.documentElement).getPropertyValue('--status-success');

// New variable to store the timeout ID for the status message
let statusMessageTimeoutId = null;

document.addEventListener('DOMContentLoaded', (event) => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 1); // Set minimum time to 1 minute in the future
    now.setSeconds(0);
    now.setMilliseconds(0);

    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    if(document.getElementById('reminderTime')) {
        document.getElementById('reminderTime').min = `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    sortAndDisplayReminders(); // Initial display of reminders

    if(alertModal) {
        alertModal.style.display = 'none'; // Ensure it starts hidden
    }
});

// Helper function to set and auto-clear the status message
function showAndAutoClearStatusMessage(message, color, duration = 5000) {
    // Clear any existing timeout so previous message doesn't suddenly disappear
    if (statusMessageTimeoutId) {
        clearTimeout(statusMessageTimeoutId);
    }

    statusMessage.textContent = message;
    statusMessage.style.color = color;

    // Set a new timeout to clear the message
    statusMessageTimeoutId = setTimeout(() => {
        statusMessage.textContent = ''; // Clear the text
        statusMessage.style.color = ''; // Reset the color
        statusMessageTimeoutId = null; // Reset the timeout ID
    }, duration); // 5000 milliseconds = 5 seconds
}


function addReminder() {
    // Clear any existing status message
    statusMessage.textContent = '';
    statusMessage.style.color = '';
    if (statusMessageTimeoutId) {
        clearTimeout(statusMessageTimeoutId);
        statusMessageTimeoutId = null;
    }

    const reminderTimeInput = document.getElementById('reminderTime');
    const reminderMessageInput = document.getElementById('reminderMessage');

    const reminderTime = new Date(reminderTimeInput.value);
    const reminderMessage = reminderMessageInput.value.trim();

    if (!reminderTimeInput.value || isNaN(reminderTime.getTime())) {
        showAndAutoClearStatusMessage("⚠️ Please select a valid date and time for your reminder.", statusErrorColor);
        return;
    }

    // Adjusting for current time provided in context
    const currentTime = new Date();
    if (reminderTime <= currentTime) {
        showAndAutoClearStatusMessage("⏳ Please select a time in the future.", statusErrorColor);
        return;
    }

    if (reminderMessage === "") {
        showAndAutoClearStatusMessage("📝 Please enter a message for your reminder.", statusErrorColor);
        return;
    }

    const timeDifference = reminderTime.getTime() - currentTime.getTime();


    const newReminder = {
        id: Date.now(), // Unique ID for each reminder
        time: reminderTime,
        message: reminderMessage,
        timeoutId: null // To store the setTimeout ID
    };

    newReminder.timeoutId = setTimeout(() => {
        triggerReminder(newReminder.id, newReminder.message);
    }, timeDifference);

    reminders.push(newReminder);
    console.log('Reminders array after adding:', reminders);
    sortAndDisplayReminders();

    showAndAutoClearStatusMessage(`✅ Reminder "${reminderMessage}" added for ${reminderTime.toLocaleString()}.`, statusSuccessColor);

    // Optional: Clear input fields after adding reminder
    reminderTimeInput.value = '';
    reminderMessageInput.value = '';
}

function sortAndDisplayReminders() {
    console.log('Calling sortAndDisplayReminders');
    reminders.sort((a, b) => a.time.getTime() - b.time.getTime());

    const remindersListDiv = document.getElementById('remindersList');
    const noRemindersMessage = document.getElementById('noRemindersMessage');

    // Clear existing displayed reminders
    remindersListDiv.innerHTML = '';

    if (reminders.length === 0) {
        console.log('No reminders to display');
        if(noRemindersMessage) {
            noRemindersMessage.style.display = 'block';
            remindersListDiv.appendChild(noRemindersMessage);
        }
    } else {
        console.log('Displaying reminders:', reminders);
        if(noRemindersMessage) {
            noRemindersMessage.style.display = 'none';
        }
    }

    reminders.forEach(reminder => {
        const reminderItem = document.createElement('div');
        reminderItem.classList.add('reminder-item');
        reminderItem.setAttribute('data-id', reminder.id);

        reminderItem.innerHTML = `
            <div class="reminder-item-info">
                <p>⏰ <strong>Time:</strong> ${reminder.time.toLocaleString()}</p>
                <p>💬 <strong>Message:</strong> ${reminder.message}</p>
            </div>
            <div class="reminder-item-actions">
                <button onclick="deleteReminder(${reminder.id})">Delete</button>
            </div>
        `;
        remindersListDiv.appendChild(reminderItem);
    });
}

function triggerReminder(id, message) {
    // Play beep sound using Web Audio API
    playBeepSound();

    // Show alert modal
    const alertModal = document.getElementById('reminderAlert');
    const alertMessageElement = document.getElementById('alertMessage');
    if (alertModal && alertMessageElement) {
        alertMessageElement.textContent = message;
        alertModal.style.display = 'flex'; // Set display to flex to show it
    }

    // Browser Notification (requires user permission)
    if (Notification.permission === "granted") {
        new Notification("🔔 Your Reminder!", {
            body: message,
            icon: 'https://cdn-icons-png.flaticon.com/512/186/186239.png'
        });
    } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                new Notification("🔔 Your Reminder!", {
                    body: message,
                    icon: 'https://cdn-icons-png.flaticon.com/512/186/186239.png'
                });
            }
        });
    }

    const triggeredItem = document.querySelector(`.reminder-item[data-id="${id}"]`);
    if (triggeredItem) {
        triggeredItem.classList.add('triggered');
        // Delay deletion slightly to allow animation to play
        setTimeout(() => {
            deleteReminder(id);
        }, 500);
    } else {
        // If element not found (e.g., already deleted by user), just remove from array
        deleteReminder(id);
    }
}

function dismissAlert() {
    alertModal.style.display = 'none'; // Hide the modal
}

function deleteReminder(idToDelete) {
    const reminderItem = document.querySelector(`.reminder-item[data-id="${idToDelete}"]`);
    if (reminderItem) {
        reminderItem.classList.add('deleting');
        setTimeout(() => {
            const reminderIndex = reminders.findIndex(r => r.id === idToDelete);
            if (reminderIndex > -1) {
                clearTimeout(reminders[reminderIndex].timeoutId);
                reminders.splice(reminderIndex, 1);
            }
            sortAndDisplayReminders();
        }, 500);
    } else {
        const reminderIndex = reminders.findIndex(r => r.id === idToDelete);
        if (reminderIndex > -1) {
            clearTimeout(reminders[reminderIndex].timeoutId);
            reminders.splice(reminderIndex, 1);
        }
        sortAndDisplayReminders();
    }
}

