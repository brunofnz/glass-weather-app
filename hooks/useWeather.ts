import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { fetchWeatherByCoords, fetchWeatherByCity, WeatherData } from '../services/weatherService';

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getWeatherByLocation = async () => {
    try {
      setLoading(true);
      setError(null);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied');
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const data = await fetchWeatherByCoords(
        location.coords.latitude,
        location.coords.longitude
      );
      setWeather(data);
    } catch (err) {
      setError('Could not fetch weather for your location');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherByCity = async (city: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setError('City not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeatherByLocation();
  }, []);

  return { weather, loading, error, getWeatherByCity, refresh: getWeatherByLocation };
};
