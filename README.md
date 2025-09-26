# React Native Template

This is a **React Native (Expo) template** with a modern file structure similar to React web projects, preconfigured with:

* React Native + Expo
* React Navigation
* React Query (`@tanstack/react-query`)
* TailwindCSS / NativeWind
* Environment variable support via `react-native-dotenv`
* AsyncStorage for token/session handling

---

## 📝 Setup Instructions

### 1. Create a new project from the template

If you are using this repo as a template:

```bash
npx degit yourusername/react-native-template my-new-app
cd my-new-app
```

Or clone it directly:

```bash
git clone https://github.com/yourusername/react-native-template.git my-new-app
cd my-new-app
```

---

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

---

### 3. Set up environment variables

1. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

2. Edit `.env` and update your values, for example:

```
API_URL=http://192.168.0.192:8000/api
NODE_ENV=development
```

> **Tip:** Use your local machine IP (like `192.168.x.x`) for mobile devices running the app via Expo Go.

---

### 4. Update `app.json` for your project

```json
{
  "expo": {
    "name": "MyNewApp",
    "slug": "my-new-app",
    "version": "1.0.0",
    "sdkVersion": "52.0.0",
    ...
  }
}
```

* Change `name` and `slug` for your new project.
* This avoids conflicts when pushing to App Store / Play Store.

---

### 5. Run the app

For development:

```bash
npx expo start
```

* Scan the QR code with **Expo Go** on your mobile device.
* Make sure your phone is on the **same Wi-Fi network** as your computer.
* If testing API requests, use your computer’s IP in `.env` (not `localhost`).

---

### 6. Common commands

| Command                | Description                              |
| ---------------------- | ---------------------------------------- |
| `npx expo start`       | Start Metro bundler (QR code for mobile) |
| `npx expo run:ios`     | Run on iOS simulator                     |
| `npx expo run:android` | Run on Android emulator                  |
| `npm run lint`         | Run ESLint                               |
| `npm run format`       | Format code with Prettier                |

---

### 7. Notes

* Keep `.env` **out of Git**. Only commit `.env.example`.
* Your template should be **generic**: avoid committing project-specific names, keys, or icons.
* All reusable hooks, API calls, and configs are already set up to follow this structure.

---

### 8. File Structure Example

```
src/
├─ assets/           # Images, fonts
├─ components/       # Reusable UI components
├─ config/           # EnvConfig, app config
├─ hooks/            # Custom hooks (e.g., useUsers)
├─ navigation/       # React Navigation stack
├─ screens/          # Screen components
├─ services/         # API services
└─ utils/            # Utility functions
```

---

