# AuthApp - React Native Authentication App

A simple, responsive mobile authentication application built with **Expo**, **Expo Router**, and **AsyncStorage**. This project demonstrates local user registration, credential validation, protected routing, and persistent login sessions.

---

## Features

- **User Registration (Signup):**
  - Input validation for required fields, valid email format, minimum 6-character password, and password confirmation matching.
  - Local credential storage using `AsyncStorage`.
- **User Authentication (Login):**
  - Verifies user credentials against locally stored registration data.
  - Displays clear error messages for invalid inputs or mismatched credentials.
- **Protected Home Screen:**
  - Accessible only to authenticated users.
  - Displays a personalized welcome message with the registered user's name and email address.
- **Bonus Features Implemented:**
  - Show/Hide password toggle on password fields.
  - Loading indicator during credential verification.
  - Persistent login session ("Remember Login").
  - Unauthorized access prevention on the Home screen.
  - Confirmation alert dialog before logging out.

---

## Tech Stack

- **Framework:** React Native (Expo SDK 58)
- **Navigation:** Expo Router (`router.push`, `router.replace`)
- **Local Storage:** `@react-native-async-storage/async-storage`
- **Language:** TypeScript

---

## Project Structure

```text
AuthApp/
├── app/
│   ├── _layout.tsx    # Root stack navigation configuration
│   ├── index.tsx      # Login Screen (Initial route)
│   ├── signup.tsx     # Signup Screen
│   └── home.tsx       # Protected Home Screen
├── app.json
└── package.json
```

---

## Application Flow

```text
Signup Screen ──(Register Success)──▶ Login Screen
                                           │
                      ┌────────────────────┴────────────────────┐
               (Credentials Match)                     (Credentials Mismatch)
                      ▼                                         ▼
                 Home Screen                              Error Message
                      │
                  (Logout)
                      ▼
                 Login Screen
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) installed on your machine
- Expo Go app installed on your iOS/Android device (or an emulator/simulator)

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd AuthApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npx expo start -c
   ```

4. **Run the app:**
   - Scan the QR code with the **Expo Go** app (Android) or Camera app (iOS).
   - Or press `a` for Android Emulator / `i` for iOS Simulator.

---

## Disclaimer

> **Note:** This project uses local device storage (`AsyncStorage`) strictly for educational and assignment purposes. In a production environment, passwords should never be stored in plain text locally; instead, use a secure backend authentication service (such as Firebase Auth, Supabase, or a custom JWT/OAuth API).
