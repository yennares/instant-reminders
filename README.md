# ⏰ Instant Reminders

A simple, privacy-first browser-based reminder application. No accounts, no tracking, no servers - everything runs locally in your browser.

![Setting a Reminder](setting_reminder.png)

## 🌟 Features

- **Privacy First** - All data stays in your browser, nothing sent to any server
- **No Registration** - Start using immediately, no sign-up required
- **Browser Notifications** - Get desktop notifications when reminders trigger
- **Audio Alerts** - Hear a beep sound using Web Audio API
- **Clean Interface** - Simple, intuitive design with purple/cyan theme
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Local Storage** - Reminders persist in browser memory during your session

## 📸 Screenshots

### Setting a Reminder
![Setting Reminder](setting_reminder.png)

### Reminder Alert
![Reminder Dialog](reminder_dialog_box.png)

## 🚀 How to Use

1. **Set a reminder:**
   - Select the date and time when you want to be reminded
   - Enter your reminder message
   - Click "Set Reminder"

2. **Manage reminders:**
   - View all active reminders in the list below
   - Delete any reminder by clicking the "Delete" button

3. **Get notified:**
   - When the time comes, you'll see a popup alert
   - Hear a beep sound (if browser allows)
   - Get a browser notification (with permission)
   - Click "Got it!" to dismiss the alert

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS variables
- **Vanilla JavaScript** - No frameworks, pure JS
- **Web Audio API** - For notification sounds
- **Browser Notifications API** - Desktop notifications

## 💻 Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yennares/instant-reminders.git
   ```

2. Navigate to the project directory:
   ```bash
   cd instant-reminders
   ```

3. Open `index.html` in your browser:
   - Double-click the file, or
   - Use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000

     # Using Node.js (http-server)
     npx http-server
     ```

4. Access at `http://localhost:8000`

## 🔒 Privacy & Security

- **No Server Communication** - Everything runs in your browser
- **No Data Collection** - We don't collect, store, or track any data
- **No Cookies** - No tracking cookies or analytics
- **No Third-Party Scripts** - Only Google Fonts for typography
- **Open Source** - Review the code yourself

## 📝 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

**Note:** Browser notifications require user permission.

## ⚠️ Limitations

- Reminders are **session-based** - they're lost if you close/refresh the page
- Requires the browser tab to remain open (or at least the browser running)
- Maximum reminder duration depends on browser timeout limits

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Yennares**
- GitHub: [@yennares](https://github.com/yennares)

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

---

**Set it, get it, forget it.** 🔒 No accounts, no tracking.
