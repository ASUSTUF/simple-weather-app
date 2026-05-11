import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ─── Theme Config ─────────────────────────────────────────────────────────────

const THEMES = {
  clear: {
    gradient: ['#F7B733', '#FC4A1A'],
    cardBg: 'rgba(255,255,255,0.18)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.75)',
    inputBg: 'rgba(255,255,255,0.25)',
    statusBar: 'light-content',
    icon: '☀️',
  },
  cloudy: {
    gradient: ['#4B6CB7', '#182848'],
    cardBg: 'rgba(255,255,255,0.12)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.65)',
    inputBg: 'rgba(255,255,255,0.18)',
    statusBar: 'light-content',
    icon: '⛅',
  },
  rain: {
    gradient: ['#2C3E50', '#3498DB'],
    cardBg: 'rgba(255,255,255,0.10)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.60)',
    inputBg: 'rgba(255,255,255,0.15)',
    statusBar: 'light-content',
    icon: '🌧️',
  },
  snow: {
    gradient: ['#8EC5FC', '#E0C3FC'],
    cardBg: 'rgba(255,255,255,0.22)',
    textPrimary: '#1a1a2e',
    textSecondary: 'rgba(26,26,46,0.65)',
    inputBg: 'rgba(255,255,255,0.35)',
    statusBar: 'dark-content',
    icon: '❄️',
  },
  night: {
    gradient: ['#0F0C29', '#302B63', '#24243E'],
    cardBg: 'rgba(255,255,255,0.08)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.55)',
    inputBg: 'rgba(255,255,255,0.12)',
    statusBar: 'light-content',
    icon: '🌙',
  },
  thunderstorm: {
    gradient: ['#1a1a2e', '#16213e', '#0f3460'],
    cardBg: 'rgba(255,255,255,0.08)',
    textPrimary: '#FFFFFF',
    textSecondary: 'rgba(255,255,255,0.55)',
    inputBg: 'rgba(255,255,255,0.12)',
    statusBar: 'light-content',
    icon: '⛈️',
  },
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
// Replace fetchWeatherFromAPI() with a real OpenWeatherMap call when ready.

const MOCK_CITIES = {
  london: {
    city: 'London',
    country: 'GB',
    temperature: 14,
    feelsLike: 12,
    description: 'Overcast Clouds',
    humidity: 78,
    windSpeed: 5.2,
    visibility: 8,
    condition: 'cloudy',
  },
  paris: {
    city: 'Paris',
    country: 'FR',
    temperature: 22,
    feelsLike: 21,
    description: 'Clear Sky',
    humidity: 52,
    windSpeed: 3.1,
    visibility: 10,
    condition: 'clear',
  },
  tokyo: {
    city: 'Tokyo',
    country: 'JP',
    temperature: 28,
    feelsLike: 31,
    description: 'Partly Cloudy',
    humidity: 68,
    windSpeed: 4.4,
    visibility: 9,
    condition: 'cloudy',
  },
  newyork: {
    city: 'New York',
    country: 'US',
    temperature: 18,
    feelsLike: 17,
    description: 'Light Rain',
    humidity: 85,
    windSpeed: 7.0,
    visibility: 6,
    condition: 'rain',
  },
  reykjavik: {
    city: 'Reykjavik',
    country: 'IS',
    temperature: -2,
    feelsLike: -6,
    description: 'Heavy Snow',
    humidity: 91,
    windSpeed: 9.3,
    visibility: 3,
    condition: 'snow',
  },
  dubai: {
    city: 'Dubai',
    country: 'AE',
    temperature: 41,
    feelsLike: 45,
    description: 'Sunny and Hot',
    humidity: 30,
    windSpeed: 2.1,
    visibility: 10,
    condition: 'clear',
  },
};

const DEMO_PRESETS = {
  Sunny: {
    city: 'Los Angeles',
    country: 'US',
    temperature: 32,
    feelsLike: 34,
    description: 'Clear Sky',
    humidity: 38,
    windSpeed: 2.5,
    visibility: 10,
    condition: 'clear',
  },
  Rainy: {
    city: 'Seattle',
    country: 'US',
    temperature: 11,
    feelsLike: 9,
    description: 'Heavy Rain',
    humidity: 92,
    windSpeed: 8.4,
    visibility: 4,
    condition: 'rain',
  },
  Cloudy: {
    city: 'Berlin',
    country: 'DE',
    temperature: 16,
    feelsLike: 15,
    description: 'Mostly Cloudy',
    humidity: 65,
    windSpeed: 4.8,
    visibility: 7,
    condition: 'cloudy',
  },
  Night: {
    city: 'Sydney',
    country: 'AU',
    temperature: 19,
    feelsLike: 18,
    description: 'Clear Night',
    humidity: 60,
    windSpeed: 3.3,
    visibility: 10,
    condition: 'night',
  },
  Storm: {
    city: 'Miami',
    country: 'US',
    temperature: 24,
    feelsLike: 27,
    description: 'Thunderstorm',
    humidity: 95,
    windSpeed: 14.2,
    visibility: 2,
    condition: 'thunderstorm',
  },
};

// ─── API (ready to activate) ──────────────────────────────────────────────────

const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY'; // Replace with your key

async function fetchWeatherFromAPI(cityName) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('City not found');
  const data = await response.json();

  const conditionId = data.weather[0].id;
  let condition = 'clear';
  if (conditionId >= 200 && conditionId < 300) condition = 'thunderstorm';
  else if (conditionId >= 300 && conditionId < 600) condition = 'rain';
  else if (conditionId >= 600 && conditionId < 700) condition = 'snow';
  else if (conditionId >= 700 && conditionId < 800) condition = 'cloudy';
  else if (conditionId === 800) condition = 'clear';
  else condition = 'cloudy';

  return {
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    description: data.weather[0].description
      .split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    visibility: Math.round((data.visibility || 0) / 1000),
    condition,
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const getFormattedDate = () => {
  const now = new Date();
  return now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
};

const normalizeCity = (input) =>
  input.trim().toLowerCase().replace(/\s+/g, '');

// ─── Main Component ───────────────────────────────────────────────────────────

const DEFAULT_WEATHER = DEMO_PRESETS.Sunny;

export default function App() {
  const [weather, setWeather]     = useState(DEFAULT_WEATHER);
  const [searchText, setSearch]   = useState('');
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  const theme = THEMES[weather.condition] || THEMES.clear;

  const loadWeather = useCallback(async (cityName) => {
    setLoading(true);
    setError('');

    const key = normalizeCity(cityName);
    await new Promise(r => setTimeout(r, 600)); // simulate network delay

    if (MOCK_CITIES[key]) {
      setWeather(MOCK_CITIES[key]);
    } else {
      // Uncomment the block below to use the real API instead of mock data:
      // try {
      //   const data = await fetchWeatherFromAPI(cityName);
      //   setWeather(data);
      // } catch {
      //   setError('City not found. Try London, Paris or Tokyo.');
      // }
      setError('City not found in demo. Try: London, Paris, Tokyo, New York, Dubai, Reykjavik.');
    }

    setLoading(false);
  }, []);

  const handleSearch = useCallback(() => {
    if (searchText.trim().length < 2) return;
    loadWeather(searchText);
    setSearch('');
  }, [searchText, loadWeather]);

  const handlePreset = useCallback((presetName) => {
    setError('');
    setWeather(DEMO_PRESETS[presetName]);
  }, []);

  return (
    <LinearGradient colors={theme.gradient} style={styles.gradient}>
      <StatusBar barStyle={theme.statusBar} translucent backgroundColor="transparent" />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >

            {/* ── Search Bar ── */}
            <View style={styles.searchRow}>
              <TextInput
                style={[styles.searchInput, {
                  backgroundColor: theme.inputBg,
                  color: theme.textPrimary,
                  borderColor: 'rgba(255,255,255,0.25)',
                }]}
                placeholder="Search city..."
                placeholderTextColor={theme.textSecondary}
                value={searchText}
                onChangeText={setSearch}
                onSubmitEditing={handleSearch}
                returnKeyType="search"
                autoCapitalize="words"
              />
              <TouchableOpacity
                style={[styles.searchBtn, { backgroundColor: theme.cardBg }]}
                onPress={handleSearch}
                activeOpacity={0.7}
              >
                <Text style={{ fontSize: 20 }}>🔍</Text>
              </TouchableOpacity>
            </View>

            {error ? (
              <Text style={[styles.errorText, { color: theme.textSecondary }]}>{error}</Text>
            ) : null}

            {/* ── Main Card ── */}
            <GlassCard bg={theme.cardBg} style={styles.mainCard}>
              {loading ? (
                <ActivityIndicator size="large" color="#fff" style={{ paddingVertical: 40 }} />
              ) : (
                <>
                  <Text style={[styles.cityName, { color: theme.textPrimary }]}>
                    {weather.city}, {weather.country}
                  </Text>
                  <Text style={[styles.dateText, { color: theme.textSecondary }]}>
                    {getFormattedDate()}
                  </Text>

                  <Text style={styles.weatherIcon}>{theme.icon}</Text>

                  <Text style={[styles.temperature, { color: theme.textPrimary }]}>
                    {weather.temperature}°
                  </Text>
                  <Text style={[styles.description, { color: theme.textSecondary }]}>
                    {weather.description}
                  </Text>
                  <Text style={[styles.feelsLike, { color: theme.textSecondary }]}>
                    Feels like {weather.feelsLike}°C
                  </Text>
                </>
              )}
            </GlassCard>

            {/* ── Details Row ── */}
            {!loading && (
              <View style={styles.detailsRow}>
                <DetailCard
                  bg={theme.cardBg}
                  icon="💧"
                  label="Humidity"
                  value={`${weather.humidity}%`}
                  textColor={theme.textPrimary}
                  subColor={theme.textSecondary}
                />
                <DetailCard
                  bg={theme.cardBg}
                  icon="💨"
                  label="Wind"
                  value={`${weather.windSpeed} m/s`}
                  textColor={theme.textPrimary}
                  subColor={theme.textSecondary}
                />
                <DetailCard
                  bg={theme.cardBg}
                  icon="👁"
                  label="Visibility"
                  value={`${weather.visibility} km`}
                  textColor={theme.textPrimary}
                  subColor={theme.textSecondary}
                />
              </View>
            )}

            {/* ── Demo Presets ── */}
            <GlassCard bg={theme.cardBg} style={styles.demoCard}>
              <Text style={[styles.demoLabel, { color: theme.textSecondary }]}>
                DEMO PRESETS
              </Text>
              <View style={styles.demoRow}>
                {Object.keys(DEMO_PRESETS).map((name) => (
                  <TouchableOpacity
                    key={name}
                    style={[styles.demoBtn, { borderColor: 'rgba(255,255,255,0.35)' }]}
                    onPress={() => handlePreset(name)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.demoBtnText, { color: theme.textPrimary }]}>
                      {name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </GlassCard>

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function GlassCard({ bg, style, children }) {
  return (
    <View style={[styles.glassCard, { backgroundColor: bg }, style]}>
      {children}
    </View>
  );
}

function DetailCard({ bg, icon, label, value, textColor, subColor }) {
  return (
    <View style={[styles.glassCard, styles.detailCard, { backgroundColor: bg }]}>
      <Text style={styles.detailIcon}>{icon}</Text>
      <Text style={[styles.detailValue, { color: textColor }]}>{value}</Text>
      <Text style={[styles.detailLabel, { color: subColor }]}>{label}</Text>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 36,
    gap: 16,
  },

  // Glass Card
  glassCard: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
    padding: 20,
    overflow: 'hidden',
  },

  // Search
  searchRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 16,
    borderWidth: 1,
  },
  searchBtn: {
    width: 50,
    height: 50,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
  },
  errorText: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: -4,
  },

  // Main Card
  mainCard: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  cityName: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  dateText: {
    fontSize: 14,
    marginTop: 4,
    marginBottom: 16,
  },
  weatherIcon: {
    fontSize: 80,
    marginVertical: 8,
  },
  temperature: {
    fontSize: 88,
    fontWeight: '200',
    letterSpacing: -4,
    marginTop: -8,
  },
  description: {
    fontSize: 18,
    fontWeight: '500',
    marginTop: 4,
    letterSpacing: 0.3,
  },
  feelsLike: {
    fontSize: 14,
    marginTop: 6,
  },

  // Details Row
  detailsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  detailCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  detailIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  detailLabel: {
    fontSize: 12,
    marginTop: 2,
  },

  // Demo Presets
  demoCard: {
    paddingVertical: 16,
  },
  demoLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 12,
    textAlign: 'center',
  },
  demoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  demoBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  demoBtnText: {
    fontSize: 13,
    fontWeight: '500',
  },
});