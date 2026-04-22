import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ActivityIndicator, SafeAreaView, Alert, FlatList, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';


import { Colors, Spacing } from '../src/styles/theme';
import { fetchWeatherByCity, fetchWeatherByCoords, fetchForecast } from '../src/api/weatherService';
import SearchBar from '../src/components/SearchBar';
import WeatherCard from '../src/components/WeatherCard';
import ForecastItem from '../src/components/ForecastItem';
import SavedCityItem from '../src/components/SavedCityItem';
import WeatherDetails from '../src/components/WeatherDetails';

export default function Page() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [savedCities, setSavedCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSavedCities();
    getUserLocation();
  }, []);

  const loadSavedCities = async () => {
    try {
      const saved = await AsyncStorage.getItem('favorite_cities');
      if (saved) setSavedCities(JSON.parse(saved));
    } catch (e) {
      console.error("Failed to load cities");
    }
  };

  const toggleFavorite = async () => {
    if (!weather) return;
    const city = weather.name;
    let updatedCities = [...savedCities];
    if (updatedCities.includes(city)) {
      updatedCities = updatedCities.filter(c => c !== city);
    } else {
      updatedCities.push(city);
    }
    setSavedCities(updatedCities);
    await AsyncStorage.setItem('favorite_cities', JSON.stringify(updatedCities));
  };

  const removeCity = async (cityToRemove) => {
    const updatedCities = savedCities.filter(c => c !== cityToRemove);
    setSavedCities(updatedCities);
    await AsyncStorage.setItem('favorite_cities', JSON.stringify(updatedCities));
  };

  const getDynamicBackground = () => {
    if (!weather) return Colors.lightBlue;
    const temp = weather.main.temp;
    if (temp > 28) return Colors.warmOrange;
    if (temp < 15) return Colors.lightBlue;
    return Colors.mainBlue;
  };

  const getUserLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Allow location access to see your local weather.');
        setLoading(false);
        return;
      }
      let location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const weatherData = await fetchWeatherByCoords(location.coords.latitude, location.coords.longitude);
      const forecastData = await fetchForecast({ lat: location.coords.latitude, lon: location.coords.longitude });
      setWeather(weatherData);
      filterAndSetForecast(forecastData);
    } catch (error) {
      Alert.alert("Location Error", "Please search for a city manually!");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (city) => {
    if (!city) return;
    setLoading(true);
    try {
      const weatherData = await fetchWeatherByCity(city);
      const forecastData = await fetchForecast(city);
      setWeather(weatherData);
      filterAndSetForecast(forecastData);
    } catch (error) {
      Alert.alert('Error', 'City not found. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSetForecast = (data) => {
    const dailyData = data.list.filter(reading => reading.dt_txt.includes("12:00:00"));
    setForecast(dailyData);
  };

 return (
    <SafeAreaView style={[styles.container, { backgroundColor: getDynamicBackground() }]}>
      {/* 1. ScrollView makes the whole app scrollable from top to bottom */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.title}>Weather App ☁️</Text>
        
        <SearchBar onSearch={handleSearch} />

        {/* Favorites stay horizontal because they are small tags */}
        {savedCities.length > 0 && (
          <View style={styles.savedContainer}>
            <FlatList 
              data={savedCities}
              horizontal 
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <SavedCityItem city={item} onPress={handleSearch} onRemove={removeCity} />
              )}
              keyExtractor={(item) => item}
              contentContainerStyle={{ paddingHorizontal: 10 }}
            />
          </View>
        )}

        {loading ? (
          <ActivityIndicator size="large" color={Colors.mainBlue} style={{ marginTop: 50 }} />
        ) : weather ? (
          <View style={styles.mainContent}>
            <WeatherCard 
              data={weather} 
              onSave={toggleFavorite} 
              isSaved={savedCities.includes(weather.name)} 
            />
            
            {/* 👇 ADDED THIS LINE RIGHT HERE 👇 */}
            <WeatherDetails data={weather} />
            
            <Text style={styles.forecastTitle}>5-Day Forecast</Text>
            
            {/* 2. Map function renders items vertically without using FlatList */}
            <View style={styles.forecastVerticalContainer}>
              {forecast.map((item) => (
                <ForecastItem key={item.dt} item={item} />
              ))}
            </View>
          </View>
        ) : (
          <Text style={styles.infoText}>Search for a city to get started!</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  scrollContent: {
    padding: Spacing.padding,
    alignItems: 'center',
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.darkText,
    marginBottom: 30,
    textAlign: 'center',
  },
  savedContainer: {
    width: '100%',
    marginBottom: 20,
  },
  mainContent: {
    width: '100%',
    alignItems: 'center',
  },
  forecastTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.darkText,
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginTop: 30,
    marginBottom: 15,
  },
  forecastVerticalContainer: {
    width: '100%',
  },
  infoText: {
    fontSize: 16,
    color: Colors.gray,
    textAlign: 'center',
    marginTop: 50,
  },
});