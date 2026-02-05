import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Search,
  MapPin,
  Wind,
  Droplets,
  Thermometer,
  CloudRain,
  Sun,
  Cloud,
  CloudLightning,
  RefreshCw
} from 'lucide-react-native';
import GlassCard from './components/GlassCard';
import { useWeather } from './hooks/useWeather';

const WeatherIcon = ({ condition, size = 64, color = '#333' }: { condition: string, size?: number, color?: string }) => {
  const c = condition?.toLowerCase() || '';
  if (c.includes('rain')) return <CloudRain size={size} color={color} />;
  if (c.includes('cloud')) return <Cloud size={size} color={color} />;
  if (c.includes('clear') || c.includes('sun')) return <Sun size={size} color={color} />;
  if (c.includes('storm')) return <CloudLightning size={size} color={color} />;
  return <Cloud size={size} color={color} />;
};

export default function App() {
  const { weather, loading, error, getWeatherByCity, refresh } = useWeather();
  const [search, setSearch] = useState('');

  const handleSearch = () => {
    if (search.trim()) {
      getWeatherByCity(search);
      setSearch('');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Dynamic Background Blobs */}
      <View style={[styles.blob, { top: -100, left: -50, backgroundColor: '#E3F2FD' }]} />
      <View style={[styles.blob, { bottom: 100, right: -100, backgroundColor: '#FFF9C4', width: 400, height: 400 }]} />
      <View style={[styles.blob, { top: '40%', right: -50, backgroundColor: '#F3E5F5' }]} />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.scrollContent}>

            {/* Search Bar */}
            <GlassCard style={styles.searchContainer} intensity={30}>
              <View style={styles.searchRow}>
                <Search size={20} color="#666" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Buscar ciudad..."
                  value={search}
                  onChangeText={setSearch}
                  onSubmitEditing={handleSearch}
                />
                <TouchableOpacity onPress={handleSearch} style={styles.searchButton}>
                  <Text style={styles.searchButtonText}>Buscar</Text>
                </TouchableOpacity>
              </View>
            </GlassCard>

            {loading ? (
              <View style={styles.center}>
                <ActivityIndicator size="large" color="#03A9F4" />
                <Text style={styles.loadingText}>Cargando clima...</Text>
              </View>
            ) : error ? (
              <View style={styles.center}>
                <GlassCard style={styles.errorCard}>
                  <Text style={styles.errorText}>{error}</Text>
                  <TouchableOpacity onPress={refresh} style={styles.refreshButton}>
                    <RefreshCw size={20} color="#fff" />
                    <Text style={styles.refreshButtonText}>Reintentar</Text>
                  </TouchableOpacity>
                </GlassCard>
              </View>
            ) : weather ? (
              <View>
                {/* Main Weather Card */}
                <GlassCard style={styles.mainCard} intensity={60}>
                  <View style={styles.locationRow}>
                    <MapPin size={20} color="#03A9F4" />
                    <Text style={styles.cityName}>{weather.name}</Text>
                  </View>

                  <View style={styles.weatherInfo}>
                    <WeatherIcon condition={weather.weather[0].main} size={100} color="#03A9F4" />
                    <Text style={styles.temperature}>{Math.round(weather.main.temp)}°</Text>
                    <Text style={styles.description}>{weather.weather[0].description}</Text>
                  </View>

                  <View style={styles.detailsGrid}>
                    <View style={styles.detailItem}>
                      <Droplets size={24} color="#03A9F4" />
                      <Text style={styles.detailValue}>{weather.main.humidity}%</Text>
                      <Text style={styles.detailLabel}>Humedad</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Wind size={24} color="#03A9F4" />
                      <Text style={styles.detailValue}>{weather.wind.speed} km/h</Text>
                      <Text style={styles.detailLabel}>Viento</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Thermometer size={24} color="#03A9F4" />
                      <Text style={styles.detailValue}>{Math.round(weather.main.feels_like)}°</Text>
                      <Text style={styles.detailLabel}>Sensación</Text>
                    </View>
                  </View>
                </GlassCard>

                {/* Additional Glass Element (Liquid effect) */}
                <GlassCard style={styles.secondaryCard} intensity={40}>
                  <View style={styles.uploadPreview}>
                    <View style={styles.uploadIconContainer}>
                      <Sun size={24} color="#4CAF50" />
                    </View>
                    <View style={styles.uploadTextContainer}>
                      <Text style={styles.uploadTitle}>Hoy está soleado</Text>
                      <Text style={styles.uploadSubtitle}>Perfecto para salir • 0% lluvia</Text>
                      <View style={styles.progressBarContainer}>
                        <LinearGradient
                          colors={['#03A9F4', '#B3E5FC']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={styles.progressBar}
                        />
                      </View>
                    </View>
                  </View>
                </GlassCard>
              </View>
            ) : null}

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
  },
  blob: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.5,
  },
  searchContainer: {
    marginBottom: 20,
    borderRadius: 50,
    padding: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#333',
  },
  searchButton: {
    backgroundColor: '#03A9F4',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  center: {
    marginTop: 100,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  errorCard: {
    padding: 20,
    alignItems: 'center',
    width: '100%',
  },
  errorText: {
    color: '#f44336',
    fontSize: 16,
    marginBottom: 15,
    textAlign: 'center',
  },
  refreshButton: {
    backgroundColor: '#03A9F4',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  refreshButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
  mainCard: {
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  cityName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginLeft: 8,
  },
  weatherInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  temperature: {
    fontSize: 80,
    fontWeight: '200',
    color: '#333',
    marginTop: 10,
  },
  description: {
    fontSize: 18,
    color: '#666',
    textTransform: 'capitalize',
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 5,
  },
  detailLabel: {
    fontSize: 12,
    color: '#999',
  },
  secondaryCard: {
    padding: 15,
    borderRadius: 50,
  },
  uploadPreview: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  uploadIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  uploadTextContainer: {
    flex: 1,
  },
  uploadTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  uploadSubtitle: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 2,
    width: '100%',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
    width: '70%',
  }
});
