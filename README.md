# simple-weather-app


A minimal, visually expressive weather application built with React Native and Expo. Designed as a portfolio project demonstrating dynamic theming, glassmorphism UI patterns, and clean component architecture.

## Preview

| Sunny | Rainy | Night | Storm |
|-------|-------|-------|-------|
|  Orange/Gold gradient |  Dark blue gradient |  Deep purple/black |  Navy gradient |

## Features

- Dynamic gradient backgrounds that change based on weather condition
- Glassmorphism cards with semi-transparent surfaces and soft borders
- City search with mock data (London, Paris, Tokyo, New York, Dubai, Reykjavik)
- Live detail panel — humidity, wind speed, visibility
- Demo preset buttons to instantly switch between weather conditions
- OpenWeatherMap API integration ready to activate with one line change

## Getting Started

**Prerequisites:** Node.js 18+, Expo CLI, Expo Go app on your device.

```bash
npx create-expo-app WeatherApp
cd WeatherApp
npm install expo-linear-gradient
```

Replace the generated `App.js` with the `WeatherApp.js` file from this repository (rename it to `App.js`), then:

```bash
npx expo start
```

Scan the QR code with Expo Go on iOS or Android.

## Connecting a Real API

The project ships with mock data so it works out of the box without any API key.
To connect OpenWeatherMap:

1. Get a free API key at [openweathermap.org](https://openweathermap.org/api)
2. In `App.js`, set your key:
   ```js
   const API_KEY = 'your_key_here';
   ```
3. In the `loadWeather` function, uncomment the `fetchWeatherFromAPI` block and remove the mock data fallback.

## Project Structure

```
App.js
│
├── THEMES         — gradient + color config per weather condition
├── MOCK_CITIES    — offline city data for demo purposes
├── DEMO_PRESETS   — preset buttons for portfolio demonstrations
├── fetchWeatherFromAPI()  — real API fetch, ready to enable
│
├── App            — root component, state management
├── GlassCard      — reusable semi-transparent card
└── DetailCard     — humidity / wind / visibility tile
```

## Built With

- [React Native](https://reactnative.dev) — cross-platform mobile framework
- [Expo](https://expo.dev) — development toolchain
- [expo-linear-gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) — dynamic gradient backgrounds
- [OpenWeatherMap API](https://openweathermap.org/api) — weather data source (optional)

## License

MIT
