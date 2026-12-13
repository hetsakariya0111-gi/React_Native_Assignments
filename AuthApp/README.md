# 🔐 React Native Authentication App (Expo Router)

A clean, modular, and type-safe mobile authentication application built with **React Native**, **Expo Router**, **TypeScript**, and **AsyncStorage**. It demonstrates local user registration, credential verification, persistent login sessions, and protected route navigation where bottom tabs remain hidden until the user logs in.

---

## ✨ Features

### Core Authentication Flow
- **User Registration (`Signup`):** Validates full name, email format (Regex), password strength (minimum 6 characters), and password confirmation before saving credentials locally.
- **User Login (`Login`):** Verifies entered credentials against stored user records and establishes a persistent session.
- **Protected Navigation (`(tabs)`):** Uses an Expo Router layout guard (`<Redirect />`) to block unauthorized access and completely hide bottom tabs for unauthenticated users.
- **User Dashboard (`Home` & `Profile`):** Displays personalized user details (`Full Name` & `Email`) and provides a secure logout flow.

### Bonus & UX Enhancements
- 👁️ **Show / Hide Password:** Toggle password visibility on both Signup and Login forms.
- ⏳ **Loading Indicators:** Visual feedback during registration and authentication checks.
- 💾 **Remember Login (Session Persistence):** Keeps users logged in across app restarts using `AsyncStorage`.
- ⚠️ **Logout Confirmation Alert:** Prompts for user confirmation before clearing the session (`AsyncStorage.removeItem()`).

---

## 🛠️ Tech Stack

- **Framework:** React Native (Expo SDK)
- **Routing:** Expo Router (File-based navigation)
- **Language:** TypeScript
- **Local Storage:** `@react-native-async-storage/async-storage`

---

## 📂 Project Structure

```text
AuthApp/
├── app/
│   ├── _layout.tsx             # Root Stack Navigator & Theme Provider
│   ├── login.tsx               # Public Login Screen
│   ├── signup.tsx              # Public Signup Screen
│   └── (tabs)/                 # Protected Tab Group (Hidden until logged in)
│       ├── _layout.tsx         # Auth Guard (Redirects to /login if unauthenticated)
│       ├── home.tsx            # Protected Home Screen with Logout
│       └── explore.tsx         # User Profile Screen
├── components/
│   └── app-tabs.tsx            # Bottom Tab Navigation Configuration
├── types/
│   └── auth.ts                 # TypeScript Interfaces
└── utils/
    └── storage.ts              # AsyncStorage Helper Functions (setItem, getItem, removeItem)
```

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd AuthApp
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npx expo start
```
Scan the QR code with the **Expo Go** app on Android/iOS, or press `a` / `i` to run on an emulator.

---

## 🔄 Application Flow

```text
  [Signup Screen] ──(Valid Registration)──> [Login Screen]
                                                  │
                                        (Verify Credentials)
                                            ┌─────┴─────┐
                                         Matched    Not Matched
                                            │           │
                                            ▼           ▼
                                     [Protected Tabs] [Error Alert]
                                      (Home / Profile)
                                            │
                                    (Logout Confirmed)
                                            │
                                            ▼
                                      [Login Screen]
```

---

## ⚠️ Security Disclaimer

This project uses `@react-native-async-storage/async-storage` for educational and assignment demonstration purposes. In production applications, credentials should be validated via a secure backend API and tokens stored using encrypted storage such as `expo-secure-store`.
