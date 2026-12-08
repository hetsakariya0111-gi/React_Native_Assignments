# AuthApp - Biometric Protected Authentication & Data Vault

A React Native mobile application built with **Expo**, **Expo Router**, **AsyncStorage**, and **Expo Local Authentication**. The app implements a complete local authentication flow (Signup & Login) paired with a biometric-protected data vault (Fingerprint / Face ID) on the Home screen.

---

## Features

### 1. Authentication Flow
- **User Registration (Signup):**
  - Validates required fields, email format, minimum 6-character password, and password matching.
  - Stores user credentials locally using `AsyncStorage`.
- **User Login:**
  - Verifies credentials against locally registered user data.
  - Maintains persistent login sessions across app restarts.
  - Includes Show/Hide password toggles and loading indicators.

### 2. Biometric Protected Data Vault
- **Hardware & Security Detection:**
  - Checks biometric hardware support (`hasHardwareAsync`).
  - Verifies active biometric enrollment (`isEnrolledAsync`).
  - Detects supported authentication types (`supportedAuthenticationTypesAsync` — Fingerprint / Face ID).
  - Displays device biometric security level (`getEnrolledLevelAsync`).
- **Confidential Data Protection:**
  - Keeps sensitive information (Account Number, Balance, Registered Mobile Number, Personal Notes) hidden by default.
  - Unlocks data only upon successful biometric authentication (`authenticateAsync`).
  - Provides a **Lock My Data** button to manually re-lock information.
  - Automatically locks confidential data when the app moves to the background or when the user logs out.

---

## Tech Stack

- **Framework:** React Native (Expo SDK 58)
- **Navigation:** Expo Router (`router.push`, `router.replace`)
- **Local Storage:** `@react-native-async-storage/async-storage`
- **Biometrics:** `expo-local-authentication`
- **Icons:** `@expo/vector-icons` (Ionicons)
- **Language:** TypeScript

---

## Project Structure

```text
AuthApp/
├── app/
│   ├── _layout.tsx    # Root stack navigation configuration
│   ├── index.tsx      # Login Screen (Initial route)
│   ├── signup.tsx     # Signup Screen
│   └── home.tsx       # Protected Home Screen & Biometric Data Vault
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
         (Confidential Data Locked)
                      │
              [Unlock My Data]
                      ▼
          Biometric Authentication
                      │
         ┌────────────┴────────────┐
     (Success)                  (Failed)
         ▼                         ▼
   Show Sensitive            Keep Data Hidden
        Data
         │
   [Lock My Data]
         ▼
  Hide Data Again
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org) installed
- Expo Go app on a physical device with Fingerprint/Face Lock enabled (or an Android/iOS Emulator configured with biometric simulation)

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
   - Scan the QR code using **Expo Go** (Android) or the **Camera** app (iOS).
   - Or press `a` for Android Emulator / `i` for iOS Simulator.

---

## Security Disclaimer

> **Note:** This project is created strictly for educational and assignment purposes. Storing credentials in plain text with `AsyncStorage` and hiding UI sections via conditional rendering is not sufficient for production apps. Production applications should use encrypted storage (`expo-secure-store`) and secure backend authentication/authorization.
