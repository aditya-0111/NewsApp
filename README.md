<div align="center">

# 📰 NewsApp

### Stay informed. Anytime. Anywhere.

A clean, fast, cross-platform **React Native** news application built with **TypeScript**, **Redux**, and **React Navigation** — delivering the latest headlines right to your fingertips on both Android and iOS.

[![React Native](https://img.shields.io/badge/React%20Native-0.76-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Redux](https://img.shields.io/badge/Redux-State%20Management-764ABC?style=for-the-badge&logo=redux&logoColor=white)](https://redux.js.org/)
[![Android](https://img.shields.io/badge/Android-Supported-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://developer.android.com/)
[![iOS](https://img.shields.io/badge/iOS-Supported-000000?style=for-the-badge&logo=apple&logoColor=white)](https://developer.apple.com/)

---

[🚀 Quick Start](#-quick-start) · [🏗 Project Structure](#-project-structure) · [🛠 Tech Stack](#-tech-stack) · [🤝 Contributing](#-contributing)

</div>

---

## 📖 About

**NewsApp** is a mobile news reader built entirely with React Native and TypeScript. It fetches and displays real-time news articles, allowing users to browse headlines, read full stories, and navigate seamlessly between categories — all in a smooth, native-feeling experience on both Android and iOS.

### ✨ Features

- 📱 **Cross-Platform** — One codebase, runs natively on Android & iOS
- ⚡ **Redux State Management** — Predictable, scalable global state
- 🧭 **React Navigation** — Fluid, native-like screen transitions
- 🛡 **TypeScript** — Fully typed for safety and maintainability
- 📐 **SafeAreaProvider** — Pixel-perfect layouts on all screen sizes
- 🗂 **Organized `src/` Architecture** — Scalable folder structure

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| [React Native](https://reactnative.dev/) | Cross-platform mobile framework |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe JavaScript |
| [Redux](https://redux.js.org/) | Global state management |
| [React Navigation](https://reactnavigation.org/) | Screen navigation |
| [React Native Safe Area Context](https://github.com/AppAndFlow/react-native-safe-area-context) | Safe area handling |

---

## 🏗 Project Structure

```
NewsApp/
├── src/
│   ├── navigation/
│   │   └── RootNavigator.tsx     # Root navigation setup
│   ├── store/
│   │   └── index.ts              # Redux store configuration
│   └── ...                       # Screens, components, slices, etc.
├── android/                      # Android native code
├── ios/                          # iOS native code
├── __tests__/                    # Unit tests
├── App.tsx                       # App entry point
├── index.js                      # React Native entry
├── package.json
└── tsconfig.json
```

---

## 🚀 Quick Start

### Prerequisites

Make sure the following are installed on your machine:

| Tool | Version | Download |
|---|---|---|
| Node.js | ≥ 18 | [nodejs.org](https://nodejs.org/) |
| JDK | ≥ 17 | [adoptium.net](https://adoptium.net/) |
| Android Studio | Latest | [developer.android.com](https://developer.android.com/studio) |
| Xcode *(macOS only)* | ≥ 15 | Mac App Store |

> 💡 **First time?** Follow the complete [React Native Environment Setup](https://reactnative.dev/docs/environment-setup) guide before continuing.

---

## 🛠 Installation

### 1. Clone the repository

```bash
git clone https://github.com/aditya-0111/NewsApp.git
cd NewsApp
```

### 2. Install dependencies

```bash
# using npm
npm install

# OR using Yarn
yarn install
```

### 3. Install iOS pods *(macOS only)*

```bash
cd ios && pod install && cd ..
```

---

## ▶️ Running the App

### Step 1 — Start the Metro bundler

Open a terminal and run:

```bash
# using npm
npm start

# OR using Yarn
yarn start
```

> Metro is the JavaScript bundler that ships with React Native. Keep it running in its own terminal.

### Step 2 — Launch the app

Open a **new terminal** and run:

**For Android:**
```bash
# using npm
npm run android

# OR using Yarn
yarn android
```

**For iOS:**
```bash
# using npm
npm run ios

# OR using Yarn
yarn ios
```

You should see the app launch in your Android Emulator or iOS Simulator. 🎉

### Step 3 — Make changes & reload

Edit `App.tsx` or any file inside `src/` and reload the app to see your changes:

| Platform | Reload shortcut |
|---|---|
| Android | Press `R` twice, or `Ctrl/Cmd + M` → Reload |
| iOS | `Cmd ⌘ + R` in the Simulator |

---

## 🧪 Running Tests

```bash
npm test
# OR
yarn test
```

Tests are located in the `__tests__/` directory.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 🔧 Troubleshooting

Having issues running the app? Try these common fixes:

- **Metro bundler errors:** Clear cache with `npm start -- --reset-cache`
- **Android build failures:** Run `cd android && ./gradlew clean` then retry
- **iOS pod issues:** Run `cd ios && pod deintegrate && pod install`
- **General issues:** See the official [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting) guide

---

## 📚 Learn More

- [React Native Docs](https://reactnative.dev/docs/getting-started) — Official getting started guide
- [Redux Toolkit](https://redux-toolkit.js.org/) — Modern Redux development
- [React Navigation](https://reactnavigation.org/docs/getting-started) — Navigation library docs
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) — TypeScript reference

---

<div align="center">

Made with ❤️ by [Aditya](https://github.com/aditya-0111)

</div>
